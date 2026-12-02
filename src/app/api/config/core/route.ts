import { connection, NextRequest, NextResponse } from "next/server"
import { readCore, writeCore } from "@/lib/server/config"

export async function GET() {
  await connection() // always read the files at request time
  return NextResponse.json(await readCore())
}

export async function PUT(req: NextRequest) {
  try {
    await writeCore(await req.json())
    return NextResponse.json(await readCore())
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 })
  }
}
