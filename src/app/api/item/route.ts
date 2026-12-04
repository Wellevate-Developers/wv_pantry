import { getItemCollection } from "@/lib/mongo/collections";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

function failure(message: string) {
  return NextResponse.json({ success: false, message }, { status: 500 });
}

// Charles David Vivas - Set Up Item Routes [Get, Post, Patch, Delete]
export async function GET() {
  try {
    const collection = await getItemCollection();
    const items = await collection.find().toArray();

    return NextResponse.json(items);
  } catch (error) {
    return failure(`Failed to Fetch Items: ${error}`);
  }
}

export async function POST(req: NextRequest) {
  try {
    const item = await req.json();
    const collection = await getItemCollection();
    const insertedItem = await collection.insertOne(item);
    return NextResponse.json(
      {
        success: true,
        message: "Item created",
        item: insertedItem,
      },
      { status: 201 },
    );
  } catch (error) {
    return failure(`Failed to Create Item: ${error}`);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const item = await req.json();
    const itemId = new ObjectId(item.id);

    const collection = await getItemCollection();
    const updatedItem = await collection.findOneAndUpdate(
      { _id: itemId },
      { $set: item },
    );

    return NextResponse.json(
      {
        success: true,
        message: "Category updated",
        item: updatedItem,
      },
      { status: 201 },
    );
  } catch (error) {
    return failure(`Failed to Patch Categories: ${error}`);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const item = await req.json();
    const itemId = new ObjectId(item.id);

    const collection = await getItemCollection();
    const deletedItem = await collection.deleteOne({ _id: itemId });

    return NextResponse.json(
      {
        success: true,
        message: "Category deleted",
        item: deletedItem,
      },
      { status: 200 },
    );
  } catch (error) {
    return failure(`Failed to Delete Item: ${error}`);
  }
}

// ------------------------------------------------
