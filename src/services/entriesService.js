import { getPeriodKey, getPeriodLabel } from '../utils/dateUtils.js'
import { query, safe } from "../lib/supabaseQuery.js";
import { getVisibleUserIds } from './reportVisibilityService.js';

// GROUP REPORT ENTRIES SERVICES
// ===========================================================

// Get all reports
// export function getReports() {
//   return query("report_entries")
//     .select(`
//       *,
//       profiles(id, username),
//       goals(name)
//     `)
//     .order("created_at", { ascending: false });
// }

export async function getReports(userId) {
  const visibleIds = await getVisibleUserIds(userId);

  return safe(
    query("report_entries")
      .select(`
        *,
        profiles(id, username),
        goals(name)
      `)
      .in("user_id", visibleIds)
      .order("created_at", { ascending: false })
  );
}

// export async function getLastCompletedPeriodReportsByUser() {
//   const reports = await safe(getReports());

//   const lastPeriod = getPeriodKey(new Date()) - 1;

//   const grouped = {};

//   for (const report of reports) {
//     const reportPeriod = getPeriodKey(report.created_at);

//     if (reportPeriod !== lastPeriod) continue;

//     if (!grouped[report.user_id]) {
//       grouped[report.user_id] = {
//         id: report.user_id,
//         user: report.profiles,
//         goals: {}
//       };
//     }

//     const goalId = report.goal_id;

//     if (!grouped[report.user_id].goals[goalId]) {
//       grouped[report.user_id].goals[goalId] = {
//         goalId,
//         goal: report.goals,
//         reports: []
//       };
//     }

//     grouped[report.user_id].goals[goalId].reports.push(report);
//   }

//   return {
//     periodLabel: getPeriodLabel(lastPeriod),
//     data: Object.values(grouped).map(user => ({
//       ...user,
//       goals: Object.values(user.goals)
//     }))
//   };
// }

export async function getLastCompletedPeriodReportsByUser(userId) {
  const reports = await getReports(userId);

  const lastPeriod = getPeriodKey(new Date()) - 1;

  const grouped = {};

  for (const report of reports) {
    const reportPeriod = getPeriodKey(report.created_at);

    if (reportPeriod !== lastPeriod) continue;

    if (!grouped[report.user_id]) {
      grouped[report.user_id] = {
        id: report.user_id,
        user: report.profiles,
        goals: {},
      };
    }

    const goalId = report.goal_id;

    if (!grouped[report.user_id].goals[goalId]) {
      grouped[report.user_id].goals[goalId] = {
        goalId,
        goal: report.goals,
        reports: [],
      };
    }

    grouped[report.user_id].goals[goalId].reports.push(report);
  }

  return {
    periodLabel: getPeriodLabel(lastPeriod),
    data: Object.values(grouped).map(user => ({
      ...user,
      goals: Object.values(user.goals),
    })),
  };
}

// Used for Report Feed
// export async function getLatestReports(limit = 20) {
//   const data = await safe(
//     getReports().limit(limit)
//   );

//   return data;
// }

export async function getLatestReports(userId, limit = 20) {
  const visibleIds = await getVisibleUserIds(userId);

  return safe(
    query("report_entries")
      .select(`
        *,
        profiles(id, username),
        goals(name)
      `)
      .in("user_id", visibleIds)
      .order("created_at", { ascending: false })
      .limit(limit)
  );
}

// PERSONAL REPORT ENTRIES SERVICES
// ===========================================================

// Get report entries for a specific user
export async function getEntries(userId) {
  return safe(
    query("report_entries")
      .select(`
        *,
        profiles(username),
        goals(name)
      `)
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
  );
}

export async function getEntriesByGoal(userId) {
  const entries = await getEntries(userId);

  const grouped = {};

  for (const entry of entries) {
    const goalId = entry.goal_id;

    if (!grouped[goalId]) {
      grouped[goalId] = {
        goal_id: goalId,
        goal: entry.goals,
        entries: []
      };
    }

    grouped[goalId].entries.push(entry);
  }

  return Object.values(grouped);
}

export async function getEntryById(id, currentUserId) {
  const visibleIds = await getVisibleUserIds(currentUserId);

  return safe(
    query("report_entries")
      .select(`
        *,
        profiles(username),
        goals(name)
      `)
      .eq("id", id)
      .in("user_id", visibleIds)
      .single()
  );
}

// Create entry for a specific user
export async function createEntry(entryData, userId) {
  return safe(
    query("report_entries")
      .insert([{ ...entryData, user_id: userId }])
      .select()
  );
}

// Update entry for a specific user
export async function updateEntry(entryId, entryData, userId) {
  return safe(
    query("report_entries")
      .update(entryData)
      .eq("id", entryId)
      .eq("user_id", userId)
      .select()
  );
}

// Delete entry for a specific user
export async function deleteEntry(entryId, userId) {
  return safe(
    query("report_entries")
      .delete()
      .eq("id", entryId)
      .eq("user_id", userId)
      .select()
  );
}