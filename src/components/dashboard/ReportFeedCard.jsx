import styles from './ReportFeedCard.module.css'
import { timeAgo } from '../../utils/dateUtils.js'
import ReportContent from '../ReportContent.jsx'

export default function ReportFeedCard({ report }) {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>{report.profiles.username}</h3>
                <p><strong>{report.goals.name}</strong></p>
                <p>{timeAgo(report.created_at)}</p>
            </div>
            
            <div className={styles.individualReport}>
                <ReportContent entry={report} inline={true}/>
            </div>
        </div>
    )
}