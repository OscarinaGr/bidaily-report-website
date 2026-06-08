import { getPeriodKey } from '../utils/dateUtils.js'

// PERIOD GROUPING
export function groupReportsByPeriod(reports) {
  const groups = new Map();

  for (const report of reports) {
    const key = getPeriodKey(report);

    if (!groups.has(key)) {
      groups.set(key, []);
    }

    groups.get(key).push(report);
  }

  return groups;
}