import { getCategoryCollection } from "@/lib/mongo/collections";
import { ObjectId } from "mongodb";
import { type NextRequest, NextResponse } from "next/server";

function failure(message: string) {
  return NextResponse.json({ success: false, message }, { status: 500 });
}

// Charles David Vivas - Set Up Category Route [Get, Post, Delete]

export async function GET() {
  try {
    const collection = await getCategoryCollection();
    const categories = await collection.find().toArray();

    return NextResponse.json(categories);
  } catch (error) {
    return failure(`Failed to Fetch Categories: ${error}`);
  }
}

export async function POST(req: NextRequest) {
  try {
    const category = await req.json();
    const collection = await getCategoryCollection();
    const insertedCategory = await collection.insertOne(category);
    return NextResponse.json(
      {
        success: true,
        message: "Category created",
        item: insertedCategory,
      },
      { status: 201 },
    );
  } catch (error) {
    return failure(`Failed to Add Category: ${error}`);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const category = await req.json();
    const categoryId = new ObjectId(category.id);

    const collection = await getCategoryCollection();
    const deletedCategory = await collection.deleteOne({ _id: categoryId });

    return NextResponse.json(
      {
        success: true,
        message: "Category deleted",
        item: deletedCategory,
      },
      { status: 201 },
    );
  } catch (error) {
    return failure(`Failed to Delete Category: ${error}`);
  }
}

// ------------------------------------
