import styles from './ReportsManagerCard.module.css';

import { MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import ReportContent from '../../ReportContent';

export default function ReportsManagerCard({ entryGroup }) {
    const navigate = useNavigate();

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>{entryGroup.goal.name}</h3>
            </div>
            {entryGroup.entries.map(entry => (
                <div key={entry.id} className={styles.individualReport}>
                    <ReportContent className={styles.reportLeft} entry={entry}/>
                    <div className={styles.reportRight}>
                        <button
                            type="button"
                            aria-label="More options"
                            className={styles.reportOptions}
                            onClick={() => navigate(`/entries-manager/reports/edit/${entry.id}`)}
                        >
                            <MoreVertical />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}