import { query, safe } from "../lib/supabaseQuery";
import { getCurrentUser } from "./authService";

export async function getGoalsByUser() {
  const user = await getCurrentUser();

  return safe(
    query("goals")
      .select("*")
      .eq("user_id", user.id)
  );
}

export async function getGoalById(id) {
  return safe(
    query("goals")
      .select(`
        *,
        profiles(username)
      `)
      .eq("id", id)
      .single()
  );
}

// Create entry for a specific user
export async function createGoal(goalData, userId) {
  return safe(
    query("goals")
      .insert([{ ...goalData, user_id: userId }])
      .select()
  );
}

export async function updateGoal(goalId, goalData, userId) {
  return safe(
    query("goals")
       .update(goalData)
       .eq("id", goalId)
       .eq("user_id", userId)
       .select()
  )
}

export async function deleteGoal(goalId, userId) {
  return safe(
    query("goals")
      .update({
        deleted_at: new Date().toISOString(),
      })
      .eq("id", goalId)
      .eq("user_id", userId)
      .select()
  );
}