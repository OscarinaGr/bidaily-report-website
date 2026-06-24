import { useEffect, useState } from "react";
import { getProfile } from "../services/profilesService";

export function useProfile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function refetch() {
        try {
            setLoading(true);
            setError(null);

            const data = await getProfile();
            setProfile(data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refetch();
    }, []);

    return {
        profile,
        loading,
        error,
        refetch,
    };
}