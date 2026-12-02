"use client"

import { AlertOctagonIcon, AlertTriangleIcon, InfoIcon } from "lucide-react"
import { useT } from "@/components/i18n"
import { Badge } from "@/components/ui/badge"
import { SEVERITIES, type Severity } from "@/lib/alerts/types"

/** Severity always carries an icon + label, never colour alone. */
export function SeverityBadge({ severity }: { severity: Severity }) {
  const t = useT()
  const raw = SEVERITIES.find((s) => s.value === severity)?.label
  const label = raw ? t(raw) : severity
  if (severity === "critical")
    return (
      <Badge variant="destructive">
        <AlertOctagonIcon /> {label}
      </Badge>
    )
  if (severity === "warning")
    return (
      <Badge variant="outline" className="border-amber-500/50 text-amber-600 dark:text-amber-400">
        <AlertTriangleIcon /> {label}
      </Badge>
    )
  return (
    <Badge variant="secondary">
      <InfoIcon /> {label}
    </Badge>
  )
}
