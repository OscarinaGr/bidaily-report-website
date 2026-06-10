import styles from './ReportOverviewCard.module.css'

import ReportContent from '../ReportContent'

export default function ReportOverviewCard({ user }) {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>{user.user.username}</h3>
            </div>
            
            <div className={styles.goalGroup}>
                {user.goals.map(goal => (
                    <div key={goal.goalId}>
                        <h4>{goal.goal.name}</h4>

                        <div className={styles.reportGroup}>
                            {goal.reports.map(report => (
                                <div key={report.id} className={styles.individualReport}>
                                    <ReportContent entry={report} inline={false}/>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}