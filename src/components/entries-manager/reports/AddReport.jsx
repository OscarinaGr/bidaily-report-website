import { useState, useEffect } from 'react';

import supabase from '../../../lib/supabaseClient';

import { createEntry } from "../../../services/entriesService.js";
import { getGoals } from '../../../services/goalsService.js';

import styles from './AddReport.module.css';
import { useNavigate } from 'react-router-dom';

export default function AddReport() {
    const [user, setUser] = useState(null);
    const [goals, setGoals] = useState([]);
    const [form, setForm] = useState({
        content: "",
        durationMinutes: 0,
        goalId: ""
    })

    const navigate = useNavigate();

    useEffect(() => {
        async function loadUser() {
            const {
                data: { user }
            } = await supabase.auth.getUser();

            setUser(user);
        }

        loadUser();
    }, [])

    useEffect(() => {
        if(!user) return;

        async function loadGoals() {
            setGoals(await getGoals(user.id))
        }
        
        loadGoals();
    }, [user])
    
    async function handleSubmit(e) {
        e.preventDefault();        

        await createEntry(
            {
                content: form.content,
                duration_minutes: form.durationMinutes,
                goal_id: form.goalId
            },
            user.id
        )

        navigate("/entries-manager/reports", { replace: true });
    }

    return(
        <div>
            <h1>Add Report</h1>
            
            <form className={styles.form} onSubmit={handleSubmit}>
                <p>Content</p>
                <textarea
                    id="content-textarea"
                    required
                    value={form.content}
                    placeholder={"Please put the content of your report (description of your completed task)"}
                    onChange={(e) =>
                        setForm(prev => ({...prev, content: e.target.value}))
                    }
                />

                <p>Goal</p>
                <select
                    id="goal-select"
                    required
                    value={form.goalId}
                    onChange={(e) =>
                    setForm(prev => ({
                        ...prev,
                        goalId: e.target.value
                    }))
                    }
                >
                    <option value="" disabled hidden>Select a goal</option>

                    {goals.map(goal => (
                        <option key={goal.id} value={goal.id}>
                            {goal.name}
                        </option>
                    ))}
                </select>

                <p>Duration Minutes (Optional)</p>
                <input
                    id="duration-minutes-input"
                    value={form.durationMinutes}
                    placeholder={"Please put the duration in which you completed your task (Optional)"}
                    onChange={(e) =>
                        setForm(prev => ({
                        ...prev,
                        durationMinutes: Number(e.target.value)
                        }))
                    }
                />
                    
                <button type="submit">Save</button>
            </form>
            
        </div>
    )
}