import { getCategoryCollection } from "@/lib/mongo/collections";
import { type NextRequest, NextResponse } from "next/server";

function failure(message: string) {
  return NextResponse.json({ success: false, message }, { status: 500 });
}

// Charles David Vivas - Set Up Initial Category Route

export async function GET(req: NextRequest) {
  try {
    const collection = await getCategoryCollection();
    const categories = await collection.find();

    return NextResponse.json(categories);
  } catch (error) {
    return failure(`Failed to Fetch Categories: ${error}`);
  }
}

export async function POST(req: NextRequest) {
  const category = await req.json();
  try {
    const collection = await getCategoryCollection();
    const insertedCategory = await collection.insertOne(category);
    return NextResponse.json(
      {
        success: true,
        message: "Notification created",
        item: insertedCategory,
      },
      { status: 201 },
    );
  } catch (error) {
    return failure(`Failed to Add Category: ${error}`);
  }
}

export async function PATCH(req: NextRequest) {
  try {
  } catch (error) {
    return failure(`Failed to Patch Category: ${error}`);
  }
}

export async function DELETE(req: NextRequest) {
  try {
  } catch (error) {
    return failure(`Failed to Delete Category: ${error}`);
  }
}

// ------------------------------------
