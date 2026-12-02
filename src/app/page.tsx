"use client"

import { useState } from "react"
import { RefreshCwIcon } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { SimpleSelect } from "@/components/simple-select"
import { BarList } from "@/components/overview/bar-list"
import { KpiCards } from "@/components/overview/kpi-cards"
import { TimelineChart } from "@/components/overview/timeline-chart"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useT } from "@/components/i18n"
import { useApi } from "@/lib/fetcher"
import { protocolColor } from "@/lib/protocols"
import type { Stats } from "@/lib/types"

const RANGE_OPTIONS = [
  { value: "1h", label: "最近 1 小时" },
  { value: "24h", label: "最近 24 小时" },
  { value: "7d", label: "最近 7 天" },
  { value: "30d", label: "最近 30 天" },
]

export default function OverviewPage() {
  const t = useT()
  const [range, setRange] = useState("24h")
  const { data, error, loading, reload } = useApi<Stats>(`/api/stats?range=${range}`, 15_000)
  const q = (k: string) => `/events?q=${encodeURIComponent(k)}&range=${range}`

  return (
    <>
      <PageHeader title={t("概览")} description={t("蜜罐攻击态势，每 15 秒自动刷新")}>
        {data?.source === "demo" && (
          <Badge variant="secondary" title={t("未找到日志文件 {file}", { file: data.logFile })}>
            {t("演示数据")}
          </Badge>
        )}
        <SimpleSelect
          value={range}
          onChange={setRange}
          options={RANGE_OPTIONS.map((o) => ({ ...o, label: t(o.label) }))}
          className="w-40"
        />
        <Button variant="outline" size="icon" onClick={reload} aria-label={t("刷新")}>
          <RefreshCwIcon className={loading ? "animate-spin" : ""} />
        </Button>
      </PageHeader>

      <div className="flex flex-col gap-4 p-4 md:p-6">
        {error && <p className="text-sm text-destructive">{t("加载失败：{error}", { error })}</p>}
        {!data ? (
          <div className="grid gap-4">
            <Skeleton className="h-24" />
            <Skeleton className="h-80" />
          </div>
        ) : (
          <>
            <KpiCards totals={data.totals} />
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <TimelineChart stats={data} />
              </div>
              <BarList
                title={t("协议分布")}
                description={t("各协议事件数")}
                items={data.protocols}
                colorFor={protocolColor}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <BarList title={t("Top 来源 IP")} items={data.topIps} hrefFor={q} />
              <BarList title={t("Top 用户名")} items={data.topUsers} hrefFor={q} />
              <BarList title={t("Top 密码")} items={data.topPasswords} hrefFor={q} />
              <BarList title={t("Top 命令")} description="SSH / TELNET / TCP / MCP" items={data.topCommands} hrefFor={q} />
              <BarList title={t("Top 请求路径")} description="HTTP" items={data.topUris} hrefFor={q} />
              <BarList title={t("命中服务")} description={t("按服务 description 统计")} items={data.services} />
            </div>
            <BarList title="Top User-Agent" items={data.topUserAgents} hrefFor={q} />
          </>
        )}
      </div>
    </>
  )
}
