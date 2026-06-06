import supabase from '../lib/supabaseClient'

const PERIOD_DAYS = 2;
const FIRST_PERIOD = new Date("2026-06-01")

// GROUP REPORT ENTRIES SERVICES
// ===========================================================

// Get all reports
export async function getReports() {
  const { data, error } = await supabase
    .from("report_entries")
    .select(`
      *,
      profiles(username),
      goals(name)
    `)

  if (error) console.log(JSON.stringify(error, null, 2));

  return data;
}

export function getPeriodKey(dateString) {
    const date = new Date(dateString);

    const diffDays = Math.floor(
        (date - FIRST_PERIOD) /
        (1000 * 60 * 60 * 24)
    );

    return Math.floor(diffDays / PERIOD_DAYS);
}

export function getPeriodLabel(periodKey = getPeriodKey()) {
    const startDate = new Date(FIRST_PERIOD);

    startDate.setDate(
        startDate.getDate() +
        periodKey * PERIOD_DAYS
    );

    const endDate = new Date(startDate);

    endDate.setDate(
        endDate.getDate() +
        PERIOD_DAYS - 1
    );

    return `${startDate.getDate()}-${endDate.getDate()} ${
        startDate.toLocaleString('en-US', { month: 'short' })
    } ${startDate.getFullYear()} Period`;
}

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

export async function getCurrentPeriodReportsByUser() {
  const reports = await getReports();

  const currentPeriod = getPeriodKey(new Date());

  const grouped = {};

  for (const report of reports) {
    const reportPeriod = getPeriodKey(report.created_at);

    if (reportPeriod !== currentPeriod) {
      continue;
    }

    if (!grouped[report.user_id]) {
      grouped[report.user_id] = {
        id: report.user_id,
        user: report.profiles,
        reports: []
      };
    }

    grouped[report.user_id].reports.push(report);
  }

  return {
    periodLabel: getPeriodLabel(currentPeriod),
    data: Object.values(grouped)
  };
}

// PERSONAL REPORT ENTRIES SERVICES
// ===========================================================

// Get report entries for a specific user
export async function getEntries(userId) {
  const { data, error } = await supabase
    .from('report_entries')
    .select(`
      *,
      profiles(username),
      goals(name)
    `)
    .eq('user_id', userId)

  if (error) {
    console.error('Error fetching report_entries:', error)
    throw error
  }
  return data
}

// Create entry for a specific user
export async function createEntry(entryData, userId) {
  const { data, error } = await supabase
    .from('report_entries')
    .insert([{ ...entryData, user_id: userId }])
    .select()

  if (error) {
    console.error('Error creating report_entry:', error)
    throw error
  }
  return data
}

// Update entry for a specific user
export async function updateEntry(entryId, entryData, userId) {
  const { data, error } = await supabase
    .from('report_entries')
    .update(entryData)
    .eq('id', entryId)
    .eq('user_id', userId)
    .select()
  
  if (error) {
    console.error('Error updating report_entry:', error)
    throw error
  }
  return data
}

// Delete entry for a specific user
export async function deleteEntry(entryId, userId) {
  const { data, error } = await supabase
    .from('report_entries')
    .delete()
    .eq('id', entryId)
    .eq('user_id', userId)
    .select()

  if (error) {
    console.error('Error deleting report_entry:', error)
    throw error
  }
  return data
}