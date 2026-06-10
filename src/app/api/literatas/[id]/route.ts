import { NextResponse } from "next/server";
import { db } from "@/lib/mock-data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const literata = db.publicUserById(id);
  if (!literata || literata.role !== "literata") {
    return NextResponse.json(
      { error: "Literata não encontrada." },
      { status: 404 },
    );
  }
  const servicos = db.servicosByLiterata(id);
  return NextResponse.json({ literata, servicos });
}
