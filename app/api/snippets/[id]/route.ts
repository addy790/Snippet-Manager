import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

export const dynamic = 'force-dynamic';


const prisma = new PrismaClient();




export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  await prisma.snippet.delete({
    where: { id: parseInt(id) },
  });

  return NextResponse.json({ message: "Deleted" });
}