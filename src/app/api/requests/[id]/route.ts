import { NextRequest, NextResponse } from "next/server";
import { getRequestById, updateRequest, deleteRequest } from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const request = getRequestById(params.id);
    if (!request) {
      return NextResponse.json(
        { success: false, error: "Spend request not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: request });
  } catch (error) {
    console.error("Error in GET /api/requests/[id]:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch spend request" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const actor = body.actor || "Finance Admin";
    const notes = body.notes;

    const updated = updateRequest(params.id, body, actor, notes);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Spend request not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error in PATCH /api/requests/[id]:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update spend request" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const deleted = deleteRequest(params.id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Spend request not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, message: "Spend request deleted successfully" });
  } catch (error) {
    console.error("Error in DELETE /api/requests/[id]:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete spend request" },
      { status: 500 }
    );
  }
}
