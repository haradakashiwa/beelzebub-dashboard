"use client"

import { useEffect, useMemo, useSyncExternalStore } from "react"
import { DEFAULT_LANG, isLang, localeOf, translator, type Lang } from "@/lib/i18n"

const KEY = "lang"
const listeners = new Set<() => void>()

function read(): Lang {
  const v = localStorage.getItem(KEY)
  if (isLang(v)) return v
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener("storage", cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener("storage", cb)
  }
}

export function setLang(lang: Lang) {
  localStorage.setItem(KEY, lang)
  for (const cb of listeners) cb()
}

/** Current UI language: saved choice, else the browser language. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_LANG)
}

export function useT() {
  const lang = useLang()
  return useMemo(() => translator(lang), [lang])
}

export function useLocale() {
  return localeOf(useLang())
}

/** Keeps <html lang> in step with the UI language; `?lang=en|zh` in the URL sets it. */
export function LangSync() {
  const lang = useLang()
  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("lang")
    if (isLang(fromUrl) && fromUrl !== localStorage.getItem(KEY)) setLang(fromUrl)
  }, [])
  useEffect(() => {
    document.documentElement.lang = localeOf(lang)
  }, [lang])
  return null
}
