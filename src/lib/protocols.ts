import type { ChartConfig } from "@/components/ui/chart"

// Fixed protocol → categorical slot mapping: colour follows the protocol, never its rank.
export const PROTOCOL_CHART: ChartConfig = {
  HTTP: { label: "HTTP", color: "var(--chart-1)" },
  SSH: { label: "SSH", color: "var(--chart-2)" },
  TCP: { label: "TCP", color: "var(--chart-3)" },
  MCP: { label: "MCP", color: "var(--chart-4)" },
  TELNET: { label: "TELNET", color: "var(--chart-5)" },
}

export function protocolColor(p: string) {
  return (PROTOCOL_CHART[p.toUpperCase()] as { color?: string } | undefined)?.color ?? "var(--muted-foreground)"
}
