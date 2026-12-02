import { NextRequest, NextResponse } from "next/server";

function failure(message: string) {
  return NextResponse.json({ success: false, message }, { status: 500 });
}

// Charles David Vivas - Set Up Initial Item Route

export async function GET(req: NextRequest) {
  try {
  } catch (error) {
    return failure("Failed to fetch notifications");
  }
}

export async function POST(req: NextRequest) {
  try {
  } catch (error) {
    return failure("Failed to create notification");
  }
}

export async function PATCH(req: NextRequest) {
  try {
  } catch (error) {
    return failure("Update failed");
  }
}

export async function DELETE(req: NextRequest) {
  try {
  } catch (error) {
    return failure("Delete failed");
  }
}

// ------------------------------------------------
