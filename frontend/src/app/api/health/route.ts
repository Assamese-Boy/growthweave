import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "growthweave-frontend",
      mode: process.env.NEXT_PUBLIC_USE_MOCK_DATA === "false" ? "api" : "prototype-mock",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
