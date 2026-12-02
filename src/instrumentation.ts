export async function register() {
  // Background jobs need Node APIs (fs, crypto) and must run once per server process.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startAlertEngine } = await import("./lib/server/alerts/engine")
    await startAlertEngine()
    const { startStatsWarmer } = await import("./lib/server/stats-cache")
    startStatsWarmer()
  }
}
