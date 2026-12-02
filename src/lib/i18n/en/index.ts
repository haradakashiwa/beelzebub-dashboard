import alerts from "./alerts"
import common from "./common"
import config from "./config"
import monitor from "./monitor"
import rules from "./rules"

const en: Record<string, string> = { ...common, ...rules, ...monitor, ...alerts, ...config }
export default en
