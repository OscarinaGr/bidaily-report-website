import styles from './ReportOverviewCard.module.css'
import { prettifyDate } from '../../utils/dateUtils'

export default function ReportOverviewCard({ users }) {
    return (
        <div className="carousel">
        {users.map(userGroup => (
            <div key={userGroup.id} className={styles.card}>
                <div className={styles.header}>
                    <h3>{userGroup.user.username}</h3>
                </div>

                <div className={styles.reportGroup}>
                    {userGroup.reports.map(report => (
                    <div key={report.id} className={styles.individualReport}>
                        <p><strong>{report.goals.name}</strong></p>
                        <p>{report.content}</p>
                        <p className="little-body">Created at {prettifyDate(report.created_at)}</p>
                        <p className="little-body">{report.duration_minutes ? report.duration_minutes : 0} minute(s) of duration</p>
                    </div>
                    ))}
                </div>
            </div>
        ))}
    </div>
    )
}