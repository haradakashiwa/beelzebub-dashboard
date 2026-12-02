"use client"

import { LanguagesIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { setLang, useLang, useT } from "@/components/i18n"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { LANGS } from "@/lib/i18n"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const lang = useLang()
  const t = useT()
  const next = LANGS.find((l) => l.value !== lang)!
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip={t("切换语言")} onClick={() => setLang(next.value)}>
          <LanguagesIcon />
          <span>{next.label}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip={t("切换主题")} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <SunIcon className="dark:hidden" />
          <MoonIcon className="hidden dark:block" />
          <span>{t("切换主题")}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
