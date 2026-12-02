"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export interface Option {
  value: string
  label: string
}

export function SimpleSelect({
  value,
  onChange,
  options,
  className,
  placeholder,
  id,
}: {
  value: string
  onChange: (v: string) => void
  options: Option[]
  className?: string
  placeholder?: string
  id?: string
}) {
  return (
    <Select items={options} value={value} onValueChange={(v) => v != null && onChange(String(v))}>
      <SelectTrigger id={id} className={className ?? "w-full"}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
