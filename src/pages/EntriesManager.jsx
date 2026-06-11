import { Link, Outlet } from "react-router-dom";

import styles from "./EntriesManager.module.css";

export default function EntriesManager() {
    return(
        <div>
            <div className={styles.entriesSelectorContainer}>
                <Link className={styles.entriesSelector} to="/entries-manager/reports">Reports</Link>
                <Link className={styles.entriesSelector} to="/entries-manager/goals">Goals</Link>
            </div>

            <Outlet />
        </div>
    )
}