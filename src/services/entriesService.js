import supabase from '../lib/supabaseClient'
import { getPeriodKey, getPeriodLabel } from '../utils/dateUtils.js'
import errorStringing from '../utils/errorUtils.js';

import { useState } from 'react'
import { useEffect } from 'react'

// GROUP REPORT ENTRIES SERVICES
// ===========================================================

// Get all reports
export function getReports() {
  return supabase
    .from("report_entries")
    .select(`
      *,
      profiles(username),
      goals(name)
    `)
    .order('created_at', { ascending: false });
}

export async function getLastCompletedPeriodReportsByUser() {
  const { data: reports, error } = await getReports();

  errorStringing(error);

  const lastPeriod = getPeriodKey(new Date()) - 1;

  const grouped = {};

  for (const report of reports) {
    const reportPeriod = getPeriodKey(report.created_at);

    if (reportPeriod !== lastPeriod) {
      continue;
    }

    if (!grouped[report.user_id]) {
      grouped[report.user_id] = {
        id: report.user_id,
        user: report.profiles,
        goals: {}
      };
    }

    const goalId = report.goal_id;

    if (!grouped[report.user_id].goals[goalId]) {
      grouped[report.user_id].goals[goalId] = {
        goalId,
        goal: report.goals,
        reports: []
      };
    }

    grouped[report.user_id].goals[goalId].reports.push(report);
  }

  return {
    periodLabel: getPeriodLabel(lastPeriod),
    data: Object.values(grouped).map(user => ({
      ...user,
      goals: Object.values(user.goals)
    }))
  };
}

// Used for Report Feed
export async function getLatestReports(limit = 20) {
  const { data, error } = await getReports()
  .order("created_at", {ascending: false})
  .limit(limit);

  errorStringing(error);
  return data;
}

export function useLatestReports() {
    const [reports, setReports] = useState([]);

    useEffect(() => {
        (async () => {
            const data = await getLatestReports();
            setReports(data || []);
        })();
    }, []);

    return reports;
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
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching report_entries:', error)
    throw error
  }
  return data
}

export async function getEntriesByGoal(userId) {
  const entries = await getEntries(userId);

  const grouped = {};

  for(const entry of entries) {
    const goalId = entry.goal_id;

    if(!grouped[goalId]) {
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

export async function getEntryById(id) {
  const { data, error} = await supabase
  .from('report_entries')
  .select(`
    *,
    profiles(username),
    goals(name)
  `)
  .eq('id', id)
  .single();

  if (error) {
    console.error('Error getEntryById: ', error);
    throw error;
  }

  return data;
}

// Create entry for a specific user
export async function createEntry(entryData, userId) {
  const { data, error } = await supabase
    .from('report_entries')
    .insert([{ ...entryData, user_id: userId }])
    .select();

  if (error) {
    console.error('Error creating report_entry:', error)
    throw error
  };
  return data;
}

// Update entry for a specific user
export async function updateEntry( entryId, entryData, userId ) {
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