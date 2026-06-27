import { query, safe } from "../lib/supabaseQuery";

export async function getVisibleUserIds(userId) {
  const memberships = await safe(
    query("group_members")
      .select("group_id")
      .eq("user_id", userId)
      .is("deleted_at", null)
  );

  const groupIds = (memberships || []).map(m => m.group_id);

  // No group → only self
  if (groupIds.length === 0) {
    return [userId];
  }

  const members = await safe(
    query("group_members")
      .select("user_id")
      .in("group_id", groupIds)
      .is("deleted_at", null)
  );

  const safeMembers = members || [];

  return [...new Set(safeMembers.map(m => m.user_id))];
}