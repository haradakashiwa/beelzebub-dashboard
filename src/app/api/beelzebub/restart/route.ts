import fs from "node:fs/promises"
import { connection, NextResponse } from "next/server"
import { st } from "@/lib/server/lang"

/**
 * Restart is requested by touching a trigger file; a host-side watcher (see
 * deploy/beelzebub-restart.path) recreates the beelzebub container. This keeps
 * the Docker socket out of the internet-facing dashboard container.
 */
const TRIGGER = process.env.BEELZEBUB_RESTART_TRIGGER

export async function GET() {
  await connection()
  const at = TRIGGER ? await fs.readFile(TRIGGER, "utf8").catch(() => null) : null
  return NextResponse.json({ available: !!TRIGGER, requestedAt: at?.trim() || null })
}

export async function POST() {
  if (!TRIGGER) return NextResponse.json({ error: st("未配置 BEELZEBUB_RESTART_TRIGGER") }, { status: 400 })
  const at = new Date().toISOString()
  await fs.writeFile(TRIGGER, at + "\n")
  return NextResponse.json({ ok: true, requestedAt: at })
}
