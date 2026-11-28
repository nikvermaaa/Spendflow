import { NextRequest, NextResponse } from "next/server";
import { getAllRequests, createRequest, getDashboardStats, getDepartmentBudgets, updateRequest } from "@/lib/db";
import { RequestStatus } from "@/types";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, x-requested-with",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

// HTTP GET: Inspection & status
export async function GET() {
  return NextResponse.json(
    {
      name: "spendflow-mcp",
      version: "1.0.0",
      protocol: "model-context-protocol",
      description: "SpendFlow MCP Server for Claude Desktop & Claude Web",
      tools: [
        {
          name: "create_vendor_spend",
          description: "Submit a new vendor software subscription, contract, or corporate spend request to SpendFlow.",
        },
        {
          name: "get_spend_dashboard",
          description: "Retrieve dashboard metrics: total monthly spend, active vendors, department budgets.",
        },
        {
          name: "list_spend_requests",
          description: "List spend requests filtered by department or status.",
        },
        {
          name: "update_spend_status",
          description: "Approve, reject, or place a spend request under review.",
        },
      ],
      status: "online",
      endpoint: "https://spendfloww.vercel.app/api/mcp",
    },
    { headers: corsHeaders }
  );
}

// HTTP POST: JSON-RPC MCP Protocol Handler
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. MCP initialize handshake
    if (body.method === "initialize") {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id: body.id,
          result: {
            protocolVersion: body.params?.protocolVersion || "2024-11-05",
            capabilities: {
              tools: {
                listChanged: false,
              },
            },
            serverInfo: {
              name: "spendflow-mcp",
              version: "1.0.0",
            },
          },
        },
        { headers: corsHeaders }
      );
    }

    // 2. MCP initialized notification
    if (body.method === "notifications/initialized") {
      return new NextResponse(null, { status: 204, headers: corsHeaders });
    }

    // 3. MCP ping
    if (body.method === "ping") {
      return NextResponse.json({ jsonrpc: "2.0", id: body.id, result: {} }, { headers: corsHeaders });
    }

    // 4. tools/list
    if (body.method === "tools/list") {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id: body.id,
          result: {
            tools: [
              {
                name: "create_vendor_spend",
                description: "Submit a new vendor software subscription, contract, or spend request to SpendFlow for finance approval.",
                inputSchema: {
                  type: "object",
                  properties: {
                    vendorName: { type: "string", description: "Name of the vendor (e.g. Datadog, Figma, AWS)" },
                    amount: { type: "number", description: "Cost amount (e.g. 2400)" },
                    department: {
                      type: "string",
                      enum: ["Engineering", "Marketing", "Sales", "Operations", "Design", "Finance"],
                      description: "Requesting department",
                    },
                    owner: { type: "string", description: "Employee requesting the spend" },
                    frequency: {
                      type: "string",
                      enum: ["monthly", "quarterly", "annual", "one-time"],
                      description: "Billing cadence",
                      default: "monthly",
                    },
                    spendLimit: { type: "number", description: "Maximum monthly spend limit" },
                    renewalDate: { type: "string", description: "Renewal date (YYYY-MM-DD)" },
                    category: { type: "string", description: "Category of service" },
                    description: { type: "string", description: "Justification or contract notes" },
                  },
                  required: ["vendorName", "amount", "department", "owner"],
                },
              },
              {
                name: "get_spend_dashboard",
                description: "Retrieve dashboard metrics: total monthly spend, active vendors, pending approvals, and department budget status.",
                inputSchema: { type: "object", properties: {} },
              },
              {
                name: "list_spend_requests",
                description: "List corporate spend requests filtered by department or status.",
                inputSchema: {
                  type: "object",
                  properties: {
                    department: { type: "string", description: "Filter by department" },
                    status: { type: "string", description: "Filter by status: pending, approved, under_review, rejected" },
                  },
                },
              },
              {
                name: "update_spend_status",
                description: "Approve, reject, or place a spend request under review in SpendFlow.",
                inputSchema: {
                  type: "object",
                  properties: {
                    requestId: { type: "string", description: "The ID of the spend request (e.g. req-102)" },
                    status: { type: "string", enum: ["approved", "rejected", "under_review", "pending"], description: "New approval status" },
                    notes: { type: "string", description: "Governance or audit notes" },
                  },
                  required: ["requestId", "status"],
                },
              },
            ],
          },
        },
        { headers: corsHeaders }
      );
    }

    // 5. tools/call
    if (body.method === "tools/call") {
      const { name, arguments: args } = body.params || {};

      if (name === "create_vendor_spend") {
        const item = createRequest({
          vendorName: args.vendorName,
          category: args.category || "Developer Tools",
          amount: Number(args.amount),
          currency: args.currency || "USD",
          frequency: args.frequency || "monthly",
          department: args.department,
          owner: args.owner,
          spendLimit: args.spendLimit ? Number(args.spendLimit) : Number(args.amount),
          renewalDate: args.renewalDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          description: args.description || `Procurement request for ${args.vendorName}`,
          status: "pending",
          source: "claude_mcp",
          actor: "Claude Assistant",
          notes: "Created via Remote MCP call",
        });

        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id: body.id,
            result: {
              content: [
                {
                  type: "text",
                  text: `✅ Spend request created in SpendFlow!\n\n• ID: ${item.id}\n• Vendor: ${item.vendorName}\n• Amount: $${item.amount.toLocaleString()} / ${item.frequency}\n• Department: ${item.department}\n• Owner: ${item.owner}\n• Status: Pending Finance Approval\n\n🔗 View live: https://spendfloww.vercel.app`,
                },
              ],
            },
          },
          { headers: corsHeaders }
        );
      }

      if (name === "get_spend_dashboard") {
        const stats = getDashboardStats();
        const budgets = getDepartmentBudgets();
        const budgetLines = budgets.map((b) => `• ${b.department}: $${b.spent.toLocaleString()} / $${b.monthlyBudget.toLocaleString()}`).join("\n");

        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id: body.id,
            result: {
              content: [
                {
                  type: "text",
                  text: `📊 **SpendFlow Dashboard Summary**\n\n• Monthly Spend: $${stats.totalMonthlySpend.toLocaleString()}\n• Active Vendors: ${stats.activeVendorsCount}\n• Pending Approvals: ${stats.pendingApprovalsCount}\n\n**Department Budgets:**\n${budgetLines}\n\n🔗 https://spendfloww.vercel.app`,
                },
              ],
            },
          },
          { headers: corsHeaders }
        );
      }

      if (name === "list_spend_requests") {
        const requests = getAllRequests({
          department: args?.department,
          status: args?.status,
        });

        const listText = requests
          .slice(0, 10)
          .map((r) => `• [${r.id}] ${r.vendorName} - $${r.amount}/${r.frequency} (${r.department}, ${r.status})`)
          .join("\n");

        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id: body.id,
            result: {
              content: [
                {
                  type: "text",
                  text: listText || "No requests found matching criteria.",
                },
              ],
            },
          },
          { headers: corsHeaders }
        );
      }

      if (name === "update_spend_status") {
        const updated = updateRequest(
          args.requestId,
          { status: args.status as RequestStatus },
          "Claude Assistant (via Remote MCP)",
          args.notes || `Status updated to ${args.status}`
        );

        if (!updated) {
          return NextResponse.json(
            {
              jsonrpc: "2.0",
              id: body.id,
              error: { code: -32602, message: `Request ID ${args.requestId} not found.` },
            },
            { headers: corsHeaders }
          );
        }

        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id: body.id,
            result: {
              content: [
                {
                  type: "text",
                  text: `✅ Request ${updated.id} (${updated.vendorName}) updated to "${updated.status}".`,
                },
              ],
            },
          },
          { headers: corsHeaders }
        );
      }
    }

    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: body.id || null,
        error: { code: -32601, message: `Method '${body.method}' not found` },
      },
      { headers: corsHeaders }
    );
  } catch (error) {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32603, message: (error as Error).message } },
      { status: 500, headers: corsHeaders }
    );
  }
}
