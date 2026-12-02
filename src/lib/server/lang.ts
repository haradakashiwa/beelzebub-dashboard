import { DEFAULT_LANG, isLang, translator, type Lang } from "@/lib/i18n"

/** Language for server-generated text with no user attached (alert notifications). */
export const SERVER_LANG: Lang = isLang(process.env.DASHBOARD_LANG) ? process.env.DASHBOARD_LANG : DEFAULT_LANG
export const st = translator(SERVER_LANG)
