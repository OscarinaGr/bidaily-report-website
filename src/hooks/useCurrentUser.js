import { useEffect, useState } from "react";
import supabase from "../lib/supabaseClient";

export function useCurrentUser() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function loadUser() {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        }
        loadUser();
    }, []);

    return user;
}