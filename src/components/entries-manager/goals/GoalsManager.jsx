import { Link, Outlet } from 'react-router-dom';

import styles from './GoalsManager.module.css';

import { useProfile } from '../../../hooks/useProfile';
import { useGoalsOnly } from '../../../hooks/useGoalsOnly';
import GoalsManagerCard from './GoalsManagerCard';
import errorStringing from '../../../utils/errorUtils';

export default function GoalsManager() {
    const { profile, loading: profileLoading, error: profileError } = useProfile();
    const { goals, loading, error, refresh } = useGoalsOnly();

    if (profileLoading || loading) return <p>Loading...</p>;
    if (profileError || error) return <p>Failed to load profile: {errorStringing(profileError || error)}</p>;

    return (
        <div>
            <h1>{profile?.username}'s Goals Manager</h1>

            <Link className={styles.addGoal} to="/entries-manager/goals/add">
                Add Goal
            </Link>

            <Outlet />

            <div className={styles.carousel}>
                {goals.map(goal => (
                    <GoalsManagerCard
                        key={goal.id}
                        goal={goal}
                        onRefresh={refresh}
                    />
                ))}
            </div>
        </div>
    );
}