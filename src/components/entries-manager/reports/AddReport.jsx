import { useNavigate } from "react-router-dom";
import { createEntry } from "../../../services/entriesService";
import ReportForm from "./ReportForm";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { useGoals } from "../../../hooks/useGoals";

export default function AddReport() {
    const user = useCurrentUser();
    const goals = useGoals();
    const navigate = useNavigate();

    async function handleSubmit(form) {
        if (!user) return;

        await createEntry(
            {
                content: form.content,
                duration_minutes: form.durationMinutes,
                goal_id: form.goalId
            },
            user.id
        );

        navigate("/entries-manager/reports", { replace: true });
    }

    if (!user) return null;

    return (
        <div>
            <h1>Add Report</h1>

            <ReportForm
                initialValues={{
                    content: "",
                    durationMinutes: 0,
                    goalId: ""
                }}
                goals={goals}
                onSubmit={handleSubmit}
                submitLabel="Save"
            />
        </div>
    );
}