import { NextResponse } from "next/server";
import { db } from "@/lib/mock-data";

export async function GET() {
  const literatas = db.listUsersByRole("literata");
  return NextResponse.json({ literatas });
}
