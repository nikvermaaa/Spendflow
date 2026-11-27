import { NextRequest, NextResponse } from "next/server";
import { getAllRequests, createRequest, getDashboardStats, getDepartmentBudgets, updateRequest } from "@/lib/db";

// HTTP JSON-RPC endpoint for remote MCP inspection and execution
export async function GET() {
  return NextResponse.json({
    name: "spendflow-mcp",
    version: "1.0.0",
    protocol: "model-context-protocol",
    description: "SpendFlow MCP server for Claude Desktop & Claude Web",
    tools: [
      {
        name: "create_vendor_spend",
        description: "Submit a new vendor software subscription, contract, or spend request to SpendFlow.",
        parameters: {
          vendorName: "string (required)",
          amount: "number (required)",
          department: "Engineering | Marketing | Sales | Operations | Design | Finance (required)",
          owner: "string (required)",
          frequency: "monthly | quarterly | annual | one-time",
          spendLimit: "number",
          renewalDate: "YYYY-MM-DD",
          category: "string",
          description: "string",
        },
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
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Standard JSON-RPC handler for tools/call
    if (body.method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id: body.id,
        result: {
          tools: [
            {
              name: "create_vendor_spend",
              description: "Submit a new vendor software subscription or spend request.",
              inputSchema: {
                type: "object",
                properties: {
                  vendorName: { type: "string" },
                  amount: { type: "number" },
                  department: { type: "string" },
                  owner: { type: "string" },
                  frequency: { type: "string" },
                  spendLimit: { type: "number" },
                  renewalDate: { type: "string" },
                  category: { type: "string" },
                  description: { type: "string" },
                },
                required: ["vendorName", "amount", "department", "owner"],
              },
            },
            {
              name: "get_spend_dashboard",
              description: "Retrieve total monthly spend and department budgets.",
              inputSchema: { type: "object", properties: {} },
            },
            {
              name: "list_spend_requests",
              description: "List spend requests.",
              inputSchema: {
                type: "object",
                properties: {
                  department: { type: "string" },
                  status: { type: "string" },
                },
              },
            },
          ],
        },
      });
    }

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
          description: args.description || "",
          status: "pending",
          source: "claude_mcp",
          actor: "Claude Assistant",
          notes: "Created via Remote MCP call",
        });

        return NextResponse.json({
          jsonrpc: "2.0",
          id: body.id,
          result: {
            content: [
              {
                type: "text",
                text: `✅ Spend request created: ${item.vendorName} ($${item.amount}/${item.frequency}) for ${item.department}. Request ID: ${item.id}. Status: Pending Finance Approval.`,
              },
            ],
          },
        });
      }

      if (name === "get_spend_dashboard") {
        const stats = getDashboardStats();
        const budgets = getDepartmentBudgets();
        return NextResponse.json({
          jsonrpc: "2.0",
          id: body.id,
          result: {
            content: [
              {
                type: "text",
                text: `Total Monthly Spend: $${stats.totalMonthlySpend}. Active Vendors: ${stats.activeVendorsCount}. Pending: ${stats.pendingApprovalsCount}.`,
              },
            ],
          },
        });
      }

      if (name === "list_spend_requests") {
        const requests = getAllRequests({
          department: args?.department,
          status: args?.status,
        });
        return NextResponse.json({
          jsonrpc: "2.0",
          id: body.id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(requests.slice(0, 10), null, 2),
              },
            ],
          },
        });
      }
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id || null,
      error: { code: -32601, message: "Method not found" },
    });
  } catch (error) {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32603, message: (error as Error).message } },
      { status: 500 }
    );
  }
}
