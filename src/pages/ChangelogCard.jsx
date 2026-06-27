import styles from './ChangelogCard.module.css'

export function ChangelogCard({ cl }) {
    return (
        <div className={styles.mainPage}>
            <header className={styles.header}>
                <h2>Changelog: {cl.title}</h2>
                <h3>Version {cl.version}</h3>
                <p>{new Date(cl.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", weekday: "long" })}</p>
            </header>
            
            <div className={styles.content}>
                <h4>Added</h4>
                <ul>
                    {cl.added.map((addition) => (
                        <li key={addition}>{addition}</li>
                    ))}
                </ul>
                <h4>Changed</h4>
                <ul>
                    {cl.changed.map((changition) => (
                        <li key={changition}>{changition}</li>
                    ))}
                </ul>
                <h4>Fixed</h4>
                <ul>
                    {cl.fixed.map((fixation) => (
                        <li key={fixation}>{fixation}</li>
                    ))}
                </ul>
            </div>
            <p>Developed by Oscarina</p>
            <div className="divider"></div>
        </div>
    )
}