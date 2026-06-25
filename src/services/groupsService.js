import { query, safe } from "../lib/supabaseQuery"

export async function getGroupByUser(userId) {
  const membership = await safe(
    query("group_members")
      .select()
      .eq("user_id", userId)
      .maybeSingle()
  );

  if (!membership) {
    return null;
  }

  return await safe(
    query("groups")
      .select()
      .eq("id", membership.group_id)
      .maybeSingle()
  );
}

export async function createGroup(groupData, userId) {
    return await safe(
        query("groups")
        .insert({
            ...groupData,
            owner_id: userId
        })
        .select('*')
        .single()
    )
}