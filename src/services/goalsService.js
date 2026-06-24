import supabase from "../lib/supabaseClient";
import errorStringing from "../utils/errorUtils";

export async function getGoalsByUser() {
    const { data: { user } } = await supabase.auth.getUser();

    const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id);

    if (error) errorStringing(error);

    return data;
}

export async function deleteGoal(goalId, userId) {
    const { data, error } = await supabase
        .from('goals')
        .delete()
        .eq('id', goalId)
        .eq('user_id', userId);

    if (error) throw error;
    return data;
}