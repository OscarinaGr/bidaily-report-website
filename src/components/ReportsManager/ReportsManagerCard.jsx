import { prettifyDate } from '../../utils/dateUtils';
import styles from './ReportsManagerCard.module.css';
import { MoreVertical } from 'lucide-react';

export default function ReportsManagerCard({ entryGroup }) {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>{entryGroup.goal.name}</h3>
            </div>
            {entryGroup.entries.map(entry => (
                <div key={entry.id} className={styles.individualReport}>
                    <div className={styles.reportLeft}>
                        <p>{entry.content}</p>
                        <p className="little-body">{prettifyDate(entry.created_at)}</p>
                        <p className="little-body">{entry.duration_minutes ?? "No"} minute(s) of duration</p>
                    </div>
                    <div className={styles.reportRight}>
                        <button type="button" aria-label="More options" className={styles.reportOptions}>
                            <MoreVertical />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}