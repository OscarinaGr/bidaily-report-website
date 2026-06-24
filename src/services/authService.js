import supabase from "../lib/supabaseClient";

export async function getCurrentUser() {
    const {
        data: { user }
    } = await supabase.auth.getUser();

    if (user) return user;
    if (!user) return null;
}