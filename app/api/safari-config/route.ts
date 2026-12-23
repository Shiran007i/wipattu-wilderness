import { NextResponse } from "next/server";
import { getSafariConfig } from "@/lib/getSafariConfig";

export async function GET() {
  return NextResponse.json(getSafariConfig());
}
