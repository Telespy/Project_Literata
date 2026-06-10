import { NextResponse } from "next/server";
import { db } from "@/lib/mock-data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const autor = db.publicUserById(id);
  if (!autor || autor.role !== "autor") {
    return NextResponse.json({ error: "Autor não encontrado." }, { status: 404 });
  }
  const obras = db
    .obrasByAuthor(id)
    .filter((o) => o.status !== "Rascunho");
  return NextResponse.json({ autor, obras });
}
