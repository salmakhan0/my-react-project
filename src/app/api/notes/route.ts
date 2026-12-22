import { NextResponse } from "next/server";
import connectDB from "../../lib/db";
import Note from "../../models/note";

export async function GET() {
  try {
    await connectDB();
    const notes = await Note.find();
    return NextResponse.json(notes);
  } catch (error) {
    console.error("Error fetching notes:", error);
    return NextResponse.json(
      { error: "Failed to fetch notes" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Request body must be a JSON object" }, { status: 400 });
  }

  const { title, content } = body as Record<string, unknown>;
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof content !== "string" ||
    !content.trim()
  ) {
    return NextResponse.json(
      { error: "title and content are required non-empty strings" },
      { status: 400 },
    );
  }

  try {
    await connectDB();
    const note = await Note.create({
      title: title.trim(),
      content: content.trim(),
    });

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error("Error creating note:", error);
    return NextResponse.json({ error: "Failed to create note" }, { status: 500 });
  }
}