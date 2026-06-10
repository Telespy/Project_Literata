import { NextResponse } from "next/server";
import { db } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase().trim();
  const genre = searchParams.get("genre");
  const status = searchParams.get("status");

  let obras = db.publicObras();

  if (q) {
    obras = obras.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        o.authorName.toLowerCase().includes(q) ||
        o.synopsis.toLowerCase().includes(q),
    );
  }
  if (genre && genre !== "Todos") {
    obras = obras.filter((o) => o.genre === genre);
  }
  if (status && status !== "Todos") {
    obras = obras.filter((o) => o.status === status);
  }

  return NextResponse.json({ obras });
}
