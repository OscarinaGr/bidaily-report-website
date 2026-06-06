import { supabase } from '../lib/supabaseClient'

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