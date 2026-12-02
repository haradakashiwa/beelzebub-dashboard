"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLocale, useT } from "@/components/i18n"
import type { Counted } from "@/lib/types"

/**
 * Ranked horizontal bar list: label + proportional bar + value. Values are always
 * printed as text, so identity/magnitude never depend on colour alone.
 */
export function BarList({
  title,
  description,
  items,
  color = "var(--chart-1)",
  colorFor,
  hrefFor,
  empty,
}: {
  title: string
  description?: string
  items: Counted[]
  color?: string
  colorFor?: (key: string) => string
  hrefFor?: (key: string) => string
  empty?: string
}) {
  const t = useT()
  const locale = useLocale()
  const max = Math.max(1, ...items.map((i) => i.count))
  return (
    <Card size="sm" className="min-w-0">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">{empty ?? t("暂无数据")}</p>
        ) : (
          <ol className="space-y-1">
            {items.map((item) => {
              const label = (
                <span className="relative z-10 truncate font-mono text-xs" title={item.key}>
                  {item.key}
                </span>
              )
              return (
                <li key={item.key} className="group relative flex h-7 items-center gap-3 rounded-md px-2 hover:bg-muted/60">
                  <span
                    className="absolute inset-y-1 left-0 rounded-r-[4px] opacity-25 transition-opacity group-hover:opacity-40"
                    style={{ width: `${(item.count / max) * 100}%`, background: colorFor?.(item.key) ?? color }}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {hrefFor ? <Link href={hrefFor(item.key)} className="hover:underline">{label}</Link> : label}
                  </span>
                  <span className="relative z-10 text-xs tabular-nums text-muted-foreground">
                    {item.count.toLocaleString(locale)}
                  </span>
                </li>
              )
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  )
}
