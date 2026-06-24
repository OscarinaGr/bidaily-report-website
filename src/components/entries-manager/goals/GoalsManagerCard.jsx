import { useState } from 'react';
import { MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import styles from './GoalsManagerCard.module.css';

import { deleteGoal } from '../../../services/goalsService';

import { useCurrentUser } from '../../../hooks/useCurrentUser';

export default function GoalsManagerCard({ goal, onRefresh }) {
    const [open, setOpen] = useState(false);
    const user = useCurrentUser();
    const navigate = useNavigate();

    async function handleDelete() {
        if (!user) return;

        await deleteGoal(goal.id, user.id);

        setOpen(false);

        if (typeof onRefresh === 'function') {
            await onRefresh();
        }
    }

    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <h3>{goal.name}</h3>

                    <button
                        type="button"
                        className={styles.menuBtn}
                        onClick={() => setOpen(prev => !prev)}
                    >
                        <MoreVertical />
                    </button>
                </div>
            </div>
            {open && (
                    <div className={styles.menu}>
                        <button
                            onClick={() => {
                                setOpen(false);
                                navigate(`/entries-manager/goals/edit/${goal.id}`);
                            }}
                        >
                            Edit
                        </button>

                        <button onClick={handleDelete}>
                            Delete
                        </button>
                    </div>
                )}
        </div>
    );
}