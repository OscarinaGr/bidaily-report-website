import styles from "./GroupForm.module.css";
import { useEffect, useState } from "react";

export function GroupForm({ initialValues, onSubmit, submitLabel = "Save" }) {
    const [form, setForm] = useState(initialValues);

    useEffect(() => {
        setForm(initialValues);
    }, [initialValues]);
    
    async function handleSubmit(e) {
        e.preventDefault();
        await onSubmit(form);
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <p>Name</p>
            <input
                required
                id="form-name"
                value={form.name ?? ""}
                onChange={(e) =>
                    setForm(prev => ({ ...prev, name: e.target.value }))
                }
            />

            <p>Description</p>
            <textarea
                required
                id="form-description"
                value={form.description ?? ""}
                onChange={(e) =>
                    setForm(prev => ({ ...prev, description: e.target.value }))
                }
            />
            
            <p>Visibility</p>
            <select
            value={form.visibility}
            onChange={(e) =>
                setForm(prev => ({
                ...prev,
                visibility: e.target.value,
                }))
            }
            >
            <option value="private">Private</option>
            <option value="public">Public</option>
            </select>

            <button type="submit">{submitLabel}</button>
        </form>
    );
}