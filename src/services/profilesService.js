import supabase from "../lib/supabaseClient";

export async function getProfile() {
    const {
        data: { user }
    } = await supabase.auth.getUser();

    const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

    return profile;
}