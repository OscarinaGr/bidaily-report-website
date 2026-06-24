import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { createGoal } from "../../../services/goalsService";
import GoalForm from "./GoalForm";

export default function AddGoal() {
    const user = useCurrentUser();
    const navigate = useNavigate();

    async function handleSubmit(form) {
        if (!user) return;

        await createGoal(
            {
                name: form.name
            },
            user.id
        )

        navigate("/entries-manager/goals", { replace: true });
    }

    if (!user) return null;

    return (
        <div>
            <h1>Add Goal</h1>
        
            <GoalForm
                initialValues={{
                    name: ""
                }}
                onSubmit={handleSubmit}
                submitLabel="Save"
            />
        </div>
    )
}