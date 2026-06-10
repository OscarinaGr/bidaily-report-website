import { useState } from 'react'
import { useEffect } from 'react'

import { getLastCompletedPeriodReportsByUser } from '../../services/entriesService.js'

import styles from './ReportOverview.module.css'
import ReportOverviewCard from './ReportOverviewCard.jsx'

export default function ReportOverview() {
    const [users, setUsers] = useState([]);
    const [periodLabel, setPeriodLabel] = useState("");

    useEffect(() => {
        async function loadUsers() {
            const { periodLabel, data } = await getLastCompletedPeriodReportsByUser();
            setUsers(data);
            setPeriodLabel(periodLabel);
        }

        loadUsers();
    }, [])
    
    return (
        <div>
            <h2>{periodLabel}</h2>
            <div className={styles.carousel}>
                {users.map(user => (
                    <ReportOverviewCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}