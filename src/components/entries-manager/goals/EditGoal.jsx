import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import GoalForm from './GoalForm';
import { getGoalById, updateGoal } from '../../../services/goalsService';
import { useCurrentUser } from '../../../hooks/useCurrentUser';

export default function EditGoal() {
    const [goal, setGoal] = useState(null);
    
    const user = useCurrentUser();
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        async function loadGoal() {
            const goal = await getGoalById(id);
            setGoal(goal);
        }
        loadGoal();
    }, [id]);

    async function handleSubmit(form) {
        if (!user) return <p>Loading...</p>;

        await updateGoal(
            id,
            {
                name: form.name
            },
            user.id
        )

        navigate("/entries-manager/goals", { replace: true });
    }

    if (!goal) return <p>Loading...</p>

    return(
        <div>
            <h1>Edit Goal</h1>
            <GoalForm
                initialValues={{
                    name: goal.name
                }}
                onSubmit={handleSubmit}
                submitLabel="Update"
            />
        </div>
    )
}