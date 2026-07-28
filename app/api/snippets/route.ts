import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export async function GET() {
  const snippets = await prisma.snippet.findMany();
  return NextResponse.json(snippets);
}

export async function POST(request: Request) {
  const body = await request.json();
  const snippet = await prisma.snippet.create({
    data: { title: body.title, code: body.code, language: body.language },
  });
  return NextResponse.json(snippet, { status: 201 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  
  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  await prisma.snippet.delete({
    where: { id: parseInt(id) },
  });

  return NextResponse.json({ message: "Deleted" });
}