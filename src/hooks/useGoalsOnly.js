import { useEffect, useState } from "react";
import { getProfile } from "../services/profilesService";
import { getGoalsByUser } from "../services/goalsService";

export function useGoalsOnly() {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function refresh() {
        try {
            setLoading(true);

            const profile = await getProfile();
            const data = await getGoalsByUser(profile.id);

            setGoals(data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refresh();
    }, []);

    return { goals, loading, error, refresh };
}