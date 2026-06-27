import { query, safe } from "../lib/supabaseQuery";

export async function getVisibleUserIds(userId) {
  const membership = await safe(
    query("group_members")
      .select("group_id")
      .eq("user_id", userId)
      .is("deleted_at", null)
      .maybeSingle()
  );

  // No group:
  // user can only see themselves.
  if (!membership) {
    return [userId];
  }

  const members = await safe(
    query("group_members")
      .select("user_id")
      .eq("group_id", membership.group_id)
      .is("deleted_at", null)
  );

  return members.map(m => m.user_id);
}