import { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';

import styles from './ReportsManager.module.css';
import ReportsManagerCard from './ReportsManagerCard';
import { getEntriesByGoal } from '../../../services/entriesService';
import { useProfile } from '../../../hooks/useProfile';

export default function ReportsManager() {
    const [groupedEntries, setGroupedEntries] = useState([]);

    const { profile, loading, error } = useProfile();

    async function load(userId) {
        if (!userId) return;

        const data = await getEntriesByGoal(userId);
        setGroupedEntries(data);
    }

    useEffect(() => {
        if (profile?.id) {
            load(profile.id);
        }
    }, [profile]);

    if (loading) return <p>Loading profile...</p>;
    if (error) return <p>Failed to load profile.</p>;

    return (
        <div>
            <h1>{profile?.username}'s Reports Manager</h1>

            <Link className={styles.addEntry} to="/entries-manager/reports/add">
                Add Entry
            </Link>

            <Outlet />

            <div className={styles.carousel}>
                {groupedEntries.map(entryGroup => (
                    <ReportsManagerCard
                        key={entryGroup.goal_id}
                        entryGroup={entryGroup}
                        onRefresh={() => load(profile.id)}
                    />
                ))}
            </div>
        </div>
    );
}