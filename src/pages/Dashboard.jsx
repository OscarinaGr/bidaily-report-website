import './Dashboard.css'
import ReportOverview from '../components/dashboard/ReportOverview.jsx'
import ReportFeed from '../components/dashboard/ReportFeed.jsx'


export default function Dashboard() {
    return(
        <main className='dashboard-page'>
            <h1>Dashboard</h1>
            <ReportOverview />
            <div className='divider'>
                <span>
                    LIVE NOW
                </span>
            </div>
            <ReportFeed />
        </main>
    )
}