import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }  // ← Remove Promise wrapper
) {
  const id = params.id;  // ← No await needed
  
  await prisma.snippet.delete({
    where: { id: parseInt(id) },
  });

  return NextResponse.json({ message: "Deleted" });
}