import styles from './Dashboard.module.css'
import ReportOverview from '../components/dashboard/ReportOverview.jsx'
import ReportFeed from '../components/dashboard/ReportFeed.jsx'


export default function Dashboard() {
    return(
        <main className={styles.dashboardPage}>
            <h1>Dashboard</h1>
            <ReportOverview />
            <div className={styles.divider}>
                <span>
                    LIVE NOW
                </span>
            </div>
            <ReportFeed />
        </main>
    )
}