"use client"

import { ActivityIcon, GlobeIcon, KeyRoundIcon, TerminalIcon, UsersIcon } from "lucide-react"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { useLocale, useT } from "@/components/i18n"
import type { Stats } from "@/lib/types"

export function KpiCards({ totals }: { totals: Stats["totals"] }) {
  const t = useT()
  const locale = useLocale()
  const items = [
    { label: "事件总数", value: totals.events, icon: ActivityIcon },
    { label: "攻击来源 IP", value: totals.uniqueIps, icon: GlobeIcon },
    { label: "登录尝试", value: totals.credentials, icon: KeyRoundIcon },
    { label: "执行命令", value: totals.commands, icon: TerminalIcon },
    { label: "交互会话", value: totals.sessions, icon: UsersIcon },
  ]
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {items.map((i) => (
        <Card key={i.label} size="sm">
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <i.icon className="size-3.5" />
              {t(i.label)}
            </CardDescription>
            <div className="text-2xl font-semibold tabular-nums">{i.value.toLocaleString(locale)}</div>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
