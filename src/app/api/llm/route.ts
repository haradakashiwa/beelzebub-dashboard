import { connection, NextRequest, NextResponse } from "next/server"
import { getLlm, saveLlm } from "@/lib/server/llm"

export async function GET() {
  await connection()
  return NextResponse.json(await getLlm())
}

export async function PUT(req: NextRequest) {
  try {
    const result = await saveLlm(await req.json())
    return NextResponse.json({ ...(await getLlm()), ...result })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 })
  }
}
