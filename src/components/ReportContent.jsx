import styles from './ReportContent.module.css';

import { prettifyDate } from '../utils/dateUtils';

export default function ReportContent({ entry, inline }) {
    return (
        <div className={styles.content}>
            <p>{entry.content}</p>
            <div className={inline ? styles.inlineFooter : styles.stackedFooter}>
                <p className="little-body">Created at {prettifyDate(entry.created_at)}</p>
                <p className="little-body">{entry.duration_minutes ?? "No"} minute(s) of duration</p>
            </div>
        </div>
    )
}