import { NextRequest, NextResponse } from "next/server";
import { getAllRequests, createRequest } from "@/lib/db";
import { Department } from "@/types";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const department = (searchParams.get("department") as Department) || undefined;
    const status = searchParams.get("status") || undefined;
    const search = searchParams.get("search") || undefined;

    const requests = getAllRequests({ department, status, search });
    return NextResponse.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    console.error("Error in GET /api/requests:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch spend requests" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.vendorName || !body.amount || !body.department || !body.owner) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: vendorName, amount, department, and owner are required",
        },
        { status: 400 }
      );
    }

    const newRequest = createRequest({
      vendorName: body.vendorName,
      category: body.category || "Developer Tools",
      amount: Number(body.amount),
      currency: body.currency || "USD",
      frequency: body.frequency || "monthly",
      department: body.department,
      owner: body.owner,
      spendLimit: body.spendLimit ? Number(body.spendLimit) : Number(body.amount),
      renewalDate: body.renewalDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: body.description || "",
      status: body.status || "pending",
      source: body.source || "manual",
      actor: body.actor,
      notes: body.notes,
    });

    return NextResponse.json({ success: true, data: newRequest }, { status: 201 });
  } catch (error) {
    console.error("Error in POST /api/requests:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create spend request" },
      { status: 500 }
    );
  }
}
