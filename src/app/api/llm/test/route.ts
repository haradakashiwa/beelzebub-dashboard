import { NextRequest, NextResponse } from "next/server"
import { testLlm } from "@/lib/server/llm"

export async function POST(req: NextRequest) {
  return NextResponse.json(await testLlm(await req.json()))
}
