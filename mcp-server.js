#!/usr/bin/env node

/**
 * SpendFlow MCP Server
 * Connects Claude Desktop / Claude Web to the SpendFlow Spend & Vendor Hub.
 * Zero AI inside the app — Claude provides reasoning and structured input,
 * SpendFlow handles persistence, live hosting, budget rules, and human approvals.
 */

const fs = require("fs");
const path = require("path");
const http = require("http");
const https = require("https");
const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { ListToolsRequestSchema, CallToolRequestSchema } = require("@modelcontextprotocol/sdk/types.js");

const APP_URL = process.env.SPENDFLOW_URL || "https://spendfloww.vercel.app";
const DATA_FILE = path.join(__dirname, "data", "spendflow.json");

// Helper: HTTP request to SpendFlow API with fallback to direct file manipulation
async function apiRequest(endpoint, method = "GET", payload = null) {
  return new Promise((resolve) => {
    try {
      const url = new URL(endpoint, APP_URL);
      const isHttps = url.protocol === "https:";
      const client = isHttps ? https : http;

      const bodyData = payload ? JSON.stringify(payload) : null;
      const options = {
        hostname: url.hostname,
        port: url.port || (isHttps ? 443 : 80),
        path: url.pathname + url.search,
        method: method,
        headers: {
          "Content-Type": "application/json",
          ...(bodyData ? { "Content-Length": Buffer.byteLength(bodyData) } : {}),
        },
        timeout: 15000,
      };

      const req = client.request(options, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            resolve({ success: false, error: "Failed to parse API response" });
          }
        });
      });

      req.on("error", (err) => {
        console.error(`[SpendFlow MCP] API request error (${APP_URL}${endpoint}):`, err.message);
        // Fallback to local file if web server is not running
        resolve(fallbackFileOperation(endpoint, method, payload));
      });

      req.on("timeout", () => {
        console.error(`[SpendFlow MCP] API request timed out after 15s (${APP_URL}${endpoint})`);
        req.destroy();
        resolve(fallbackFileOperation(endpoint, method, payload));
      });

      if (bodyData) {
        req.write(bodyData);
      }
      req.end();
    } catch (err) {
      resolve(fallbackFileOperation(endpoint, method, payload));
    }
  });
}

function fallbackFileOperation(endpoint, method, payload) {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return { success: false, error: "Local data file not found and web API unreachable" };
    }
    const db = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));

    if (endpoint.startsWith("/api/requests") && method === "POST") {
      const id = `req-${Date.now().toString().slice(-6)}`;
      const now = new Date().toISOString();
      const newRequest = {
        id,
        vendorName: payload.vendorName,
        category: payload.category || "Developer Tools",
        amount: Number(payload.amount),
        currency: payload.currency || "USD",
        frequency: payload.frequency || "monthly",
        department: payload.department,
        owner: payload.owner,
        spendLimit: Number(payload.spendLimit || payload.amount),
        renewalDate: payload.renewalDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        description: payload.description || "",
        status: payload.status || "pending",
        source: "claude_mcp",
        createdAt: now,
        updatedAt: now,
        auditLog: [
          {
            id: `aud-${Date.now().toString().slice(-6)}`,
            action: "Created via Claude MCP (File Fallback)",
            timestamp: now,
            actor: "Claude Assistant",
            notes: "Recorded directly to local database store",
          },
        ],
      };
      db.requests.unshift(newRequest);
      fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
      return { success: true, data: newRequest };
    }

    if (endpoint.startsWith("/api/requests") && method === "GET") {
      return { success: true, count: db.requests.length, data: db.requests };
    }

    if (endpoint.startsWith("/api/departments")) {
      const depts = ["Engineering", "Marketing", "Sales", "Design", "Operations", "Finance"];
      const budgets = depts.map((d) => ({
        department: d,
        monthlyBudget: db.budgets[d] || 10000,
        spent: 0,
        allocated: 0,
        currency: "USD",
      }));
      return { success: true, data: budgets };
    }

    return { success: true, data: db };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

// Initialize MCP Server
const server = new Server(
  {
    name: "spendflow-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register Available Tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "create_vendor_spend",
        description:
          "Submit a new vendor software subscription, contract, or corporate spend request to SpendFlow for finance approval. Call this whenever a user wants to log, approve, or request software/services (e.g. AWS, Figma, Datadog, GitHub, Salesforce).",
        inputSchema: {
          type: "object",
          properties: {
            vendorName: {
              type: "string",
              description: "The name of the vendor or service provider (e.g., 'Datadog', 'GitHub Enterprise', 'AWS').",
            },
            amount: {
              type: "number",
              description: "The cost amount (e.g., 2400).",
            },
            currency: {
              type: "string",
              description: "Currency code, defaults to 'USD'.",
              default: "USD",
            },
            frequency: {
              type: "string",
              enum: ["monthly", "quarterly", "annual", "one-time"],
              description: "Billing cadence: 'monthly', 'quarterly', 'annual', or 'one-time'.",
            },
            department: {
              type: "string",
              enum: ["Engineering", "Marketing", "Sales", "Operations", "Design", "Finance"],
              description: "The requesting department responsible for this budget.",
            },
            owner: {
              type: "string",
              description: "The employee or team lead requesting the spend (e.g., 'Alex Chen').",
            },
            spendLimit: {
              type: "number",
              description: "Optional maximum monthly spend cap/limit approved for this vendor.",
            },
            renewalDate: {
              type: "string",
              description: "Contract renewal date in YYYY-MM-DD format (e.g., '2026-12-15').",
            },
            category: {
              type: "string",
              enum: [
                "Infrastructure",
                "Developer Tools",
                "Marketing & Growth",
                "Design & Creative",
                "Sales & CRM",
                "Security & Compliance",
                "Productivity & Collaboration",
              ],
              description: "Category of the service.",
            },
            description: {
              type: "string",
              description: "Business justification, team context, or notes extracted from quote/contract.",
            },
          },
          required: ["vendorName", "amount", "department", "owner"],
        },
      },
      {
        name: "get_spend_dashboard",
        description:
          "Retrieve the overall SpendFlow dashboard metrics: total monthly spend, active subscriptions count, pending approvals count, and department budget status.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "list_spend_requests",
        description:
          "List corporate spend requests from SpendFlow, optionally filtered by department or status (pending, approved, under_review, rejected).",
        inputSchema: {
          type: "object",
          properties: {
            department: {
              type: "string",
              enum: ["Engineering", "Marketing", "Sales", "Operations", "Design", "Finance"],
              description: "Optional department filter.",
            },
            status: {
              type: "string",
              enum: ["all", "pending", "approved", "under_review", "rejected"],
              description: "Optional status filter.",
            },
          },
        },
      },
      {
        name: "update_spend_status",
        description:
          "Approve, reject, or place a spend request under review in SpendFlow.",
        inputSchema: {
          type: "object",
          properties: {
            requestId: {
              type: "string",
              description: "The ID of the spend request (e.g., 'req-102').",
            },
            status: {
              type: "string",
              enum: ["approved", "rejected", "under_review", "pending"],
              description: "The new approval status.",
            },
            notes: {
              type: "string",
              description: "Reason or governance notes for the status change.",
            },
          },
          required: ["requestId", "status"],
        },
      },
    ],
  };
});

// Handle Tool Executions
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "create_vendor_spend") {
      const payload = {
        vendorName: args.vendorName,
        amount: Number(args.amount),
        currency: args.currency || "USD",
        frequency: args.frequency || "monthly",
        department: args.department,
        owner: args.owner,
        spendLimit: args.spendLimit ? Number(args.spendLimit) : Number(args.amount),
        renewalDate: args.renewalDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        category: args.category || "Developer Tools",
        description: args.description || `Procurement request for ${args.vendorName}`,
        status: "pending",
        source: "claude_mcp",
        actor: "Claude Assistant",
        notes: `Auto-created via Claude MCP from user request`,
      };

      const res = await apiRequest("/api/requests", "POST", payload);

      if (!res.success) {
        return {
          content: [
            {
              type: "text",
              text: `Failed to create spend request in SpendFlow: ${res.error || "Unknown error"}`,
            },
          ],
        };
      }

      const item = res.data;
      const responseText = [
        `✅ Spend request successfully created in SpendFlow!`,
        ``,
        `📋 **Request Details:**`,
        `• **Request ID:** ${item.id}`,
        `• **Vendor:** ${item.vendorName}`,
        `• **Amount:** $${item.amount.toLocaleString()} / ${item.frequency}`,
        `• **Spend Limit:** $${item.spendLimit.toLocaleString()}`,
        `• **Department:** ${item.department}`,
        `• **Owner:** ${item.owner}`,
        `• **Category:** ${item.category}`,
        `• **Renewal Date:** ${item.renewalDate}`,
        `• **Status:** ⏳ Pending Finance Approval`,
        ``,
        `🔗 **View & Edit in Live App:**`,
        `${APP_URL}/#${item.id}`,
        ``,
        `*A Finance Manager can now open SpendFlow, review the justification, edit limits, and approve or reject the request.*`,
      ].join("\n");

      return {
        content: [{ type: "text", text: responseText }],
      };
    }

    if (name === "get_spend_dashboard") {
      const statsRes = await apiRequest("/api/stats", "GET");
      const deptRes = await apiRequest("/api/departments", "GET");

      const stats = statsRes.data || {};
      const depts = deptRes.data || [];

      const deptSummary = depts
        .map(
          (d) =>
            `• **${d.department}:** $${d.spent.toLocaleString()} spent of $${d.monthlyBudget.toLocaleString()} budget (${Math.round((d.spent / d.monthlyBudget) * 100)}% utilized)`
        )
        .join("\n");

      const responseText = [
        `📊 **SpendFlow Real-Time Spend Overview:**`,
        ``,
        `• **Total Monthly Spend:** $${(stats.totalMonthlySpend || 0).toLocaleString()}`,
        `• **Annualized Run Rate:** $${(stats.annualRunRate || 0).toLocaleString()}`,
        `• **Active Vendors:** ${stats.activeVendorsCount || 0}`,
        `• **Pending Approvals:** ${stats.pendingApprovalsCount || 0}`,
        `• **Overall Budget Utilization:** ${stats.budgetUtilizationPercentage || 0}%`,
        ``,
        `🏢 **Department Budgets:**`,
        deptSummary,
        ``,
        `🔗 Open Dashboard: ${APP_URL}`,
      ].join("\n");

      return {
        content: [{ type: "text", text: responseText }],
      };
    }

    if (name === "list_spend_requests") {
      const params = new URLSearchParams();
      if (args.department) params.set("department", args.department);
      if (args.status && args.status !== "all") params.set("status", args.status);

      const res = await apiRequest(`/api/requests?${params.toString()}`, "GET");
      const requests = res.data || [];

      if (requests.length === 0) {
        return {
          content: [{ type: "text", text: "No spend requests found matching your filter criteria." }],
        };
      }

      const rows = requests.slice(0, 8).map((r) => {
        const badge = r.status === "approved" ? "✅ Approved" : r.status === "pending" ? "⏳ Pending" : r.status === "under_review" ? "🔍 Under Review" : "❌ Rejected";
        return `• [${r.id}] **${r.vendorName}** — $${r.amount.toLocaleString()}/${r.frequency} (${r.department}, Owner: ${r.owner}) | ${badge}`;
      });

      const responseText = [
        `📋 **SpendFlow Requests (${requests.length} total):**`,
        ``,
        ...rows,
        requests.length > 8 ? `\n*...and ${requests.length - 8} more. Open the dashboard to see all.*` : ``,
        ``,
        `🔗 Live Dashboard: ${APP_URL}`,
      ].join("\n");

      return {
        content: [{ type: "text", text: responseText }],
      };
    }

    if (name === "update_spend_status") {
      const res = await apiRequest(`/api/requests/${args.requestId}`, "PATCH", {
        status: args.status,
        actor: "Claude via MCP",
        notes: args.notes || `Status updated to ${args.status}`,
      });

      if (!res.success) {
        return {
          content: [{ type: "text", text: `Failed to update status for ${args.requestId}: ${res.error || "Not found"}` }],
        };
      }

      return {
        content: [
          {
            type: "text",
            text: `✅ Request **${args.requestId}** (${res.data.vendorName}) status updated to **${args.status.toUpperCase()}**.\n\n🔗 View in SpendFlow: ${APP_URL}/#${args.requestId}`,
          },
        ],
      };
    }

    return {
      content: [{ type: "text", text: `Unknown tool: ${name}` }],
      isError: true,
    };
  } catch (error) {
    return {
      content: [{ type: "text", text: `Error executing ${name}: ${error.message}` }],
      isError: true,
    };
  }
});

// Start Transport if executed directly
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("SpendFlow MCP Server running on stdio transport");
}

if (require.main === module) {
  main().catch((err) => {
    console.error("Fatal error starting SpendFlow MCP Server:", err);
    process.exit(1);
  });
}

module.exports = { server, apiRequest, fallbackFileOperation };
