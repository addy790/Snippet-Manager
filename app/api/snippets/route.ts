import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();
export async function GET() {
    const snippets = await prisma.snippet.findMany();
    return NextResponse.json(snippets);
    }

export async function POST(request: Request) {
  const body = await request.json();  // Read the JSON the frontend sent
  // body.title, body.code, body.language
  
  const snippet = await prisma.snippet.create({
    data: {
      title: body.title,
      code: body.code,
      language: body.language,
    },
  });
  
  return NextResponse.json(snippet, { status: 201 });  // 201 = "Created"
}    