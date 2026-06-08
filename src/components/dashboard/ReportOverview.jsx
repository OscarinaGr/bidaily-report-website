import { useState } from 'react'
import { useEffect } from 'react'

import { getCurrentPeriodReportsByUser } from '../../services/entriesService.js'

import ReportOverviewCard from './ReportOverviewCard.jsx'

export default function ReportOverview() {
    const [users, setUsers] = useState([]);
    const [periodLabel, setPeriodLabel] = useState("");

    useEffect(() => {
        async function loadUsers() {
            const { periodLabel, data } = await getCurrentPeriodReportsByUser();
            setUsers(data);
            setPeriodLabel(periodLabel);
        }

        loadUsers();
    }, [])
    
    return (
        <div>
            <h2>{periodLabel}</h2>
            <ReportOverviewCard users={users} />
        </div>
    );
}