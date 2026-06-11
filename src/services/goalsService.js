import supabase from "../lib/supabaseClient";
import errorStringing from "../utils/errorUtils";

export async function getGoals(userId) {
    const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', userId);

    if (error) errorStringing(error);

    return data;
}