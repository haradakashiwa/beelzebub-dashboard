import { connection, NextResponse } from "next/server"
import { readHistory } from "@/lib/server/alerts/store"

export async function GET() {
  await connection()
  return NextResponse.json(await readHistory())
}
