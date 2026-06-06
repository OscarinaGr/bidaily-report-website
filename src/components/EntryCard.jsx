import GoalBadge from './GoalBadge';

export default function EntryCard({ entry }) {
    return (
        <div className="entry-card">
            <div className="entry-card-header">
                <span>{entry.profiles.username}</span>
                <GoalBadge goal={entry.goals} />
            </div>
            <div className="entry-card-body">
                <span>{entry.content}</span>
            </div>
            <div className="entry-card-footer">
                <span>{entry.created_at}</span>
                <span>{entry.duration_minutes} minutes</span>
            </div>
        </div>
    );
}