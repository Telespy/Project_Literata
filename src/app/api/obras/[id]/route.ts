import { NextResponse } from "next/server";
import { db } from "@/lib/mock-data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const obra = db.obraById(id);
  if (!obra || obra.status === "Rascunho") {
    return NextResponse.json({ error: "Obra não encontrada." }, { status: 404 });
  }
  return NextResponse.json({ obra });
}
