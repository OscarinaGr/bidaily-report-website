export default function ReportOverviewCard({ users }) {
    return (
        <div className="carousel">
        {users.map(userGroup => (
            <div key={userGroup.id} className="card">
                <h3>{userGroup.user.username}</h3>

                {userGroup.reports.map(report => (
                <div key={report.id}>
                    <strong>{report.goals.name}</strong>
                    <p>{report.content}</p>
                </div>
                ))}
            </div>
        ))}
    </div>
    )
}