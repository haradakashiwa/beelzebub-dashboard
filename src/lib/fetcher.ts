"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    cache: "no-store",
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(body.error ?? res.statusText)
  return body as T
}

/** Minimal polling fetch hook (keeps previous data while refreshing). */
export function useApi<T>(url: string | null, intervalMs = 0) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const seq = useRef(0)

  const reload = useCallback(async () => {
    if (!url) return
    const id = ++seq.current
    setLoading(true)
    try {
      const d = await api<T>(url)
      if (id === seq.current) {
        setData(d)
        setError(null)
      }
    } catch (e) {
      if (id === seq.current) setError((e as Error).message)
    } finally {
      if (id === seq.current) setLoading(false)
    }
  }, [url])

  useEffect(() => {
    const first = setTimeout(reload, 0)
    const t = intervalMs ? setInterval(reload, intervalMs) : undefined
    return () => {
      clearTimeout(first)
      clearInterval(t)
    }
  }, [reload, intervalMs])

  return { data, error, loading, reload, setData }
}
