"use client"

import { useMemo } from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useLocale, useT } from "@/components/i18n"
import { PROTOCOL_CHART } from "@/lib/protocols"
import type { Stats } from "@/lib/types"

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 })

function fmt(range: string, locale: string) {
  const opts: Intl.DateTimeFormatOptions =
    range === "1h" || range === "24h"
      ? { hour: "2-digit", minute: "2-digit" }
      : range === "7d"
        ? { month: "numeric", day: "numeric", hour: "2-digit" }
        : { month: "numeric", day: "numeric" }
  const f = new Intl.DateTimeFormat(locale, opts)
  return (t: number) => f.format(new Date(t))
}

export function TimelineChart({ stats }: { stats: Stats }) {
  // Only draw protocols that actually appear, in fixed order (colours stay put).
  const present = Object.keys(PROTOCOL_CHART).filter((p) => stats.timeline.some((r) => (r[p] as number) > 0))
  const t = useT()
  const locale = useLocale()
  const format = useMemo(() => fmt(stats.range, locale), [stats.range, locale])
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>{t("攻击趋势")}</CardTitle>
        <CardDescription>{t("按协议堆叠的事件数")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={PROTOCOL_CHART} className="aspect-auto h-[280px] w-full">
          <AreaChart data={stats.timeline} margin={{ left: -12, right: 8, top: 8 }}>
            <CartesianGrid vertical={false} strokeOpacity={0.5} />
            <XAxis
              dataKey="t"
              type="number"
              scale="time"
              domain={["dataMin", "dataMax"]}
              tickFormatter={format}
              tickLine={false}
              axisLine={false}
              minTickGap={40}
            />
            <YAxis tickLine={false} axisLine={false} allowDecimals={false} width={48} tickFormatter={(v: number) => compact.format(v)} />
            <ChartTooltip
              cursor={{ strokeDasharray: "3 3" }}
              content={<ChartTooltipContent indicator="line" labelFormatter={(_, p) => format(p?.[0]?.payload?.t)} />}
            />
            {present.map((p) => (
              <Area
                key={p}
                dataKey={p}
                type="monotone"
                stackId="a"
                stroke={`var(--color-${p})`}
                strokeWidth={2}
                fill={`var(--color-${p})`}
                fillOpacity={0.18}
                isAnimationActive={false}
              />
            ))}
            {present.length > 1 && <ChartLegend content={<ChartLegendContent />} />}
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
