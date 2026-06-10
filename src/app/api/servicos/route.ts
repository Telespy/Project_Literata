import { NextResponse } from "next/server";
import { db } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const q = searchParams.get("q")?.toLowerCase().trim();

  let servicos = db.listServicos();

  if (type && type !== "Todos") {
    servicos = servicos.filter((s) => s.type === type);
  }
  if (q) {
    servicos = servicos.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.literataName.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q),
    );
  }

  return NextResponse.json({ servicos });
}
