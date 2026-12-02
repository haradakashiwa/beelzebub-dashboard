import { NextRequest, NextResponse } from "next/server"
import type { AlertRule } from "@/lib/alerts/types"
import { evaluateRule, sampleEvents } from "@/lib/server/alerts/evaluate"

/** Dry run: evaluates the (unsaved) rule now without notifying anyone. */
export async function POST(req: NextRequest) {
  const rule = (await req.json()) as AlertRule
  const ev = await evaluateRule(rule, true)
  const samples = ev.error ? [] : await sampleEvents(rule, ev.firing.length ? ev.firing : ev.groups, 5)
  return NextResponse.json({ ...ev, samples })
}
