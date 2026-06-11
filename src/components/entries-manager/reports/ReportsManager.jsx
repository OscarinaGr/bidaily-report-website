import { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { getProfile } from '../../../services/profilesService';

import styles from './ReportsManager.module.css';

import ReportsManagerCard from './ReportsManagerCard';
import { getEntriesByGoal } from '../../../services/entriesService';

export default function ReportsManager() {
    const [groupedEntries, setGroupedEntries] = useState([]);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        async function loadProfile() {
            setProfile(await getProfile());
        }

        loadProfile();
    }, [])

    useEffect(() => {
        if(!profile) {
            return
        }

        async function loadEntries() {
            const data = await getEntriesByGoal(profile?.id)

            setGroupedEntries(data);
        }
        
        loadEntries();
    }, [profile])
    
    return (
        <div>
            <h1>{profile?.username}'s Reports Manager</h1>
            <Link className={styles.addEntry} to="/entries-manager/reports/add">Add Entry</Link>

            <Outlet />

            <div className={styles.carousel}>
                {groupedEntries.map(entryGroup => (
                    <ReportsManagerCard key={entryGroup.goal_id} entryGroup={entryGroup} />
                ))}
            </div>
        </div>
    )
}