import styles from './ReportsManagerCard.module.css';

import { MoreVertical } from 'lucide-react';
import ReportContent from '../ReportContent';

export default function ReportsManagerCard({ entryGroup }) {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>{entryGroup.goal.name}</h3>
            </div>
            {entryGroup.entries.map(entry => (
                <div key={entry.id} className={styles.individualReport}>
                    <ReportContent className={styles.reportLeft} entry={entry}/>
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