import styles from './ReportsManagerCard.module.css';

import { MoreVertical } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import ReportContent from '../../ReportContent';
import { deleteEntry } from "../../../services/entriesService";

import { useCurrentUser } from "../../../hooks/useCurrentUser";

export default function ReportsManagerCard({ entryGroup, onRefresh }) {
    const [openMenuId, setOpenMenuId] = useState(null);
    const user = useCurrentUser();
    const navigate = useNavigate();

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3>{entryGroup.goal.name}</h3>
            </div>
            {entryGroup.entries.map(entry => 
                {const isOpen = openMenuId === entry.id;
                return (
                    <div key={entry.id} className={styles.individualReport}>
                        <ReportContent className={styles.reportLeft} entry={entry}/>
                        <div className={styles.reportRight}>
                            <button
                                type="button"
                                aria-label="More options"
                                className={styles.reportOptions}
                                onClick={() => setOpenMenuId(isOpen ? null : entry.id)}
                            >
                            
                                <MoreVertical />
                            </button>

                            {isOpen && (
                                <div className={styles.popupMenu}>
                                    <button
                                    onClick={() =>
                                        {
                                            setOpenMenuId(null);
                                            navigate(`/entries-manager/reports/edit/${entry.id}`);
                                        }
                                    }
                                    >
                                    Edit
                                    </button>

                                    <button
                                    onClick={async () => {
                                        await deleteEntry(entry.id, user.id);
                                        await onRefresh();
                                    }}
                                    >
                                    Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    )
                    }
                )
            }
        </div>
    )
}

// navigate(`/entries-manager/reports/edit/${entry.id}`)