

export default function ReportFeedCard({ report }) {
    return (
        <div className="card">
            <p>{report.profiles.username}</p>
            <p><strong>{report.goals.name}</strong></p>
            
            <p className="little-body">Created at {report.created_at}</p>
            <p className="little-body">{report.duration_minutes} minutes</p>

            <p>{report.content}</p>
        </div>
    )
}