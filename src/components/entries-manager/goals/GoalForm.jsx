import styles from "./GoalForm.module.css"
import { useState } from "react";

export default function GoalForm({ initialValues, onSubmit, submitLabel = "Save" }) {
    const [form, setForm] = useState(initialValues);
    
    async function handleSubmit(e) {
        e.preventDefault();
        await onSubmit(form);
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <p>Name</p>
            <textarea
                required
                id="form-textarea"
                value={form.name ?? ""}
                onChange={(e) =>
                    setForm(prev => ({ ...prev, name: e.target.value }))
                }
            />
            <button type="submit">{submitLabel}</button>
        </form>
    );
}