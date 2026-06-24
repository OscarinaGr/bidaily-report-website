import { useState } from "react";
import styles from "./ReportForm.module.css"

export default function ReportForm({
    initialValues,
    goals,
    onSubmit,
    submitLabel = "Save"
}) {
    const [form, setForm] = useState(initialValues);

    async function handleSubmit(e) {
        e.preventDefault();
        await onSubmit(form);
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <p>Content</p>
            <textarea
                required
                id="form-textarea"
                value={form.content ?? ""}
                onChange={(e) =>
                    setForm(prev => ({ ...prev, content: e.target.value }))
                }
            />

            <p>Goal</p>
            <select
                required
                id="form-select"
                value={form.goalId}
                onChange={(e) =>
                    setForm(prev => ({ ...prev, goalId: e.target.value }))
                }
            >
                <option value="" disabled>Select a goal</option>
                {goals.map(goal => (
                    <option key={goal.id} value={goal.id}>
                        {goal.name}
                    </option>
                ))}
            </select>

            <p>Duration Minutes</p>
            <input
                id="form-input"
                value={form.durationMinutes ?? ""}
                onChange={(e) =>
                    setForm(prev => ({
                        ...prev,
                        durationMinutes: Number(e.target.value)
                    }))
                }
            />

            <button type="submit">{submitLabel}</button>
        </form>
    );
}