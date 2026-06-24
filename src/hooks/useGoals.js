import { useEffect, useState } from "react";
import { getGoalsByUser } from "../services/goalsService";

export function useGoals() {
    const [goals, setGoals] = useState([]);

    useEffect(() => {
        async function loadGoals() {
            setGoals(await getGoalsByUser());
        }

        loadGoals();
    }, []);

    return goals;
}