import { NextResponse } from "next/server";
import { resetToSeed } from "@/lib/db";

export async function POST() {
  try {
    const data = resetToSeed();
    return NextResponse.json({
      success: true,
      message: "SpendFlow database reset to seed data",
      data,
    });
  } catch (error) {
    console.error("Error in POST /api/seed:", error);
    return NextResponse.json(
      { success: false, error: "Failed to reset seed data" },
      { status: 500 }
    );
  }
}
