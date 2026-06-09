import styles from './ReportFeedCard.module.css'
import { prettifyDate, timeAgo } from '../../utils/dateUtils.js'

export default function ReportFeedCard({ report }) {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>{report.profiles.username}</h3>
                <p><strong>{report.goals.name}</strong></p>
                <p>{timeAgo(report.created_at)}</p>
            </div>

            <div className={styles.content}>
                <p>{report.content}</p>
            </div>

            <div className={styles.footer}>
                <p className="little-body">Created at {prettifyDate(report.created_at)}</p>
            <p className="little-body">{report.duration_minutes ? report.duration_minutes : "No"} minute(s) of duration</p>
            </div>
        </div>
    )
}