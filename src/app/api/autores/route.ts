import { NextResponse } from "next/server";
import { db } from "@/lib/mock-data";

export async function GET() {
  const autores = db.listUsersByRole("autor").map((a) => ({
    ...a,
    obrasCount: db
      .obrasByAuthor(a.id)
      .filter((o) => o.status !== "Rascunho").length,
  }));
  return NextResponse.json({ autores });
}
