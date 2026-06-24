import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ReportForm from './ReportForm';
import { getEntryById, updateEntry } from '../../../services/entriesService';
import { useGoals } from '../../../hooks/useGoals';
import { useCurrentUser } from '../../../hooks/useCurrentUser';

export default function EditReport() {
    const [entry, setEntry] = useState(null);
    
    const user = useCurrentUser();
    const goals = useGoals();
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        async function loadEntry() {
            const entry = await getEntryById(id);
            setEntry(entry);
        }
        loadEntry();
    }, [id]);

    async function handleSubmit(form) {
        if (!user) return null;

        await updateEntry(
            id,
            {
                content: form.content,
                duration_minutes: form.durationMinutes,
                goal_id: form.goalId
            },
            user.id
        )

        navigate("/entries-manager/reports", { replace: true });
    }

    if (!entry) return <p>Loading...</p>

    return(
        <div>
            <p>EditReport would be here; {id}</p>
            <ReportForm
                initialValues={{
                    content: entry.content,
                    durationMinutes: entry.duration_minutes,
                    goalId: entry.goal_id
                }}
                goals={goals}
                onSubmit={handleSubmit}
                submitLabel="Update"
            />
        </div>
    )
}