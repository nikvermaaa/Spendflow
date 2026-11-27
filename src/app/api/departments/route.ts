import { NextResponse } from "next/server";
import { getDepartmentBudgets } from "@/lib/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const budgets = getDepartmentBudgets();
    return NextResponse.json({ success: true, data: budgets });
  } catch (error) {
    console.error("Error in GET /api/departments:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch department budgets" },
      { status: 500 }
    );
  }
}
