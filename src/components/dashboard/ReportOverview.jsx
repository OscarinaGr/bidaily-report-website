import './ReportOverview.css'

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

    console.log(users);
    console.log(users.map);
    
    return (
        <div>
            <h1>{periodLabel}</h1>
            <ReportOverviewCard users={users} />
        </div>
    );
}