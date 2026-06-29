import { query, safe } from "../lib/supabaseQuery";
import supabase from "../lib/supabaseClient";

export async function getMembersByGroup(groupId) {
    return await safe(
    query("group_members")
        .select(`
        user_id,
        profiles (
            username
        )
        `)
        .eq("group_id", groupId)
    );
}

export async function addMember(groupId, userId, role) {
    return await safe(
    query("group_members")
        .insert({
            group_id: groupId,
            user_id: userId,
            role: role
        })
    );
}

export async function getUsersInGroup() {
    return await safe(
        query("group_members")
            .select(`
                user_id
            `)      
    )
}

// export async function getUsersWithoutGroup() {
//   const users = await getUsers();
//   const usersInGroup = await getUsersInGroup();

//   const ids = new Set(
//     usersInGroup.map((m) => m.user_id)
//   );

//   return users.filter(
//     (u) => !ids.has(u.id)
//   );
// }

export async function getUsersWithoutGroup() {
    return await safe(
        supabase.rpc("get_users_without_group")
    )
}

export async function removeMember(groupId, userId) {
  return await safe(
    query("group_members")
      .update(
        {
            deleted_at: new Date().toISOString()
        }
      )
      .eq("group_id", groupId)
      .eq("user_id", userId)
  );
}