import path from "node:path"
import { st } from "./lang"

const root = process.env.BEELZEBUB_DIR ?? path.join(/*turbopackIgnore: true*/ process.cwd(), "beelzebub")

/** Path of beelzebub.yaml (core configuration). */
export const CORE_CONFIG_PATH =
  process.env.BEELZEBUB_CORE_CONFIG ?? path.join(/*turbopackIgnore: true*/ root, "configurations", "beelzebub.yaml")

/** Directory holding one YAML file per honeypot service. */
export const SERVICES_DIR =
  process.env.BEELZEBUB_SERVICES_DIR ?? path.join(/*turbopackIgnore: true*/ root, "configurations", "services")

/**
 * JSON log file written by beelzebub (core.logging.logsPath). When unset we
 * resolve logsPath from beelzebub.yaml relative to BEELZEBUB_DIR.
 */
export const LOG_FILE_OVERRIDE = process.env.BEELZEBUB_LOG_FILE
export const BEELZEBUB_ROOT = root

export const DISABLED_SUFFIX = ".disabled"

/** Accepts only plain "<name>.yaml" file names to prevent path traversal. */
export function safeServiceFile(name: string): string {
  if (!/^[A-Za-z0-9._-]+\.yaml$/.test(name) || name.startsWith(".")) {
    throw new Error(st("非法的文件名: {name}", { name }))
  }
  return name
}
