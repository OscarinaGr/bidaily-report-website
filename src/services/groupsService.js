import { query, safe } from "../lib/supabaseQuery"

export async function getGroup(id) {
  return await safe(
    query("groups")
      .select()
      .eq("id", id)
      .maybeSingle()
  );
}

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

  return getGroup(membership.group_id)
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

export async function updateGroup(groupId, groupData) {
  return await safe(
    query("groups")
    .update(groupData)
    .eq("id", groupId)
    .select()
    .single()
  )
}

export async function deleteGroup(groupId) {
  await safe(
    query("group_members")
      .update({
        deleted_at: new Date().toISOString()
      })
      .eq("group_id", groupId)
  );

  return await safe(
    query("groups")
      .update({
        deleted_at: new Date().toISOString()
      })
      .eq("id", groupId)
  );
}