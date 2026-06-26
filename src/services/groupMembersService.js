import { query, safe } from "../lib/supabaseQuery";

export async function getMembersByGroup(groupId) {
    return await safe(
    query("group_members")
        .select(`
        user_id,
        profiles (
            id,
            username,
            avatar_url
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