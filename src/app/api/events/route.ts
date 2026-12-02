import { NextRequest, NextResponse } from "next/server"
import { loadEvents } from "@/lib/server/events"
import { LOKI_URL, lokiEvents } from "@/lib/server/loki"
import { filterByRange, RANGES, type RangeKey } from "@/lib/server/stats"

/**
 * Cursor-paginated events, newest first. `total` is only computed for the first
 * page (cursor absent) and is -1 afterwards.
 */
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  const protocol = sp.get("protocol")?.toUpperCase()
  const status = sp.get("status") ?? undefined
  const q = sp.get("q")?.trim() || undefined
  const r = sp.get("range") ?? "7d"
  const range = (r in RANGES ? r : "all") as RangeKey | "all"
  const cursor = sp.get("cursor") || undefined
  const limit = Math.min(200, Math.max(10, Number(sp.get("pageSize") ?? 50)))
  const filters = {
    protocol: protocol && protocol !== "ALL" ? protocol : undefined,
    status: status && status !== "all" ? status : undefined,
    q,
  }

  if (LOKI_URL) {
    try {
      return NextResponse.json({ source: "log", ...(await lokiEvents({ range, limit, cursor, ...filters })) })
    } catch (e) {
      return NextResponse.json({ error: (e as Error).message }, { status: 502 })
    }
  }

  const { events, source } = await loadEvents()
  let list = range === "all" ? events : filterByRange(events, range)
  if (filters.protocol) list = list.filter((e) => e.Protocol.toUpperCase() === filters.protocol)
  if (filters.status) list = list.filter((e) => e.Status === filters.status)
  if (q) {
    const needle = q.toLowerCase()
    list = list.filter((e) =>
      [e.SourceIp, e.User, e.Password, e.Command, e.RequestURI, e.UserAgent, e.Msg, e.Description, e.Body]
        .some((v) => v?.toLowerCase().includes(needle)),
    )
  }
  const offset = Number(cursor ?? 0)
  return NextResponse.json({
    source,
    total: cursor ? -1 : list.length,
    items: list.slice(offset, offset + limit),
    nextCursor: offset + limit < list.length ? String(offset + limit) : null,
  })
}
