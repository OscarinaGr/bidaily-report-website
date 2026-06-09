import styles from './ReportOverviewCard.module.css'
import { prettifyDate } from '../../utils/dateUtils'

export default function ReportOverviewCard({ user }) {
    return (
        <div key={user.id} className={styles.card}>
            <div className={styles.header}>
                <h3>{user.user.username}</h3>
            </div>
            
            <div className={styles.goalGroup}>
                {user.goals.map(goal => (
                    <div key={goal.goalId}>
                        <h4>{goal.goal.name}</h4>

                        <div className={styles.reportGroup}>
                            {goal.reports.map(report => (
                                <div className={styles.individualReport}>
                                    <p key={report.id}>{">"} {report.content}</p>
                                    <p className="little-body">Created at {prettifyDate(report.created_at)}</p>
                                    <p className="little-body">{report.duration_minutes ?? "No"} minute(s) of duration</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}