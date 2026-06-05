export function getPeriodStart(date, periodDays = 2) {
  const msPerDay = 86400000
  const dayIndex = Math.floor(date.getTime() / msPerDay)
  const bucket = Math.floor(dayIndex / periodDays) * periodDays
  return new Date(bucket * msPerDay)
}

export function groupEntriesByPeriod(entries, periodDays = 2) {
  const groups = {}

  for (const entry of entries) {
    const key = getPeriodStart(new Date(entry.created_at), periodDays).toISOString()

    if (!groups[key]) groups[key] = []
    groups[key].push(entry)
  }

  return groups
}

export function sortGroupsDesc(groups) {
  return Object.entries(groups)
    .sort(([a], [b]) => new Date(b) - new Date(a))
}