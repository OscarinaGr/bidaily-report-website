export default function EntryCard({ entry }) {
    return (
        <div className="entry-card">
            <div className="entry-card-header">
                <h2>{entry.username}</h2>
                <span>{entry.goal_id}</span>
            </div>
            <div className="entry-card-body">
                <p>{entry.description}</p>
            </div>
            <div className="entry-card-footer">
                <button>Read More</button>
            </div>
        </div>
    );
}