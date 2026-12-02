import { Badge } from "@/components/ui/badge"
import { protocolColor } from "@/lib/protocols"

export function ProtocolBadge({ protocol }: { protocol: string }) {
  return (
    <Badge variant="outline" className="gap-1.5 font-mono text-[11px] uppercase">
      <span className="size-2 rounded-full" style={{ background: protocolColor(protocol) }} aria-hidden />
      {protocol}
    </Badge>
  )
}
