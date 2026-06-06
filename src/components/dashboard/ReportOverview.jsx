import './ReportOverview.css'

import '../../services/entriesService.js'
import { getLatestReportsByUser } from '../../services/entriesService.js'

export default function ReportOverview() {
    const users = getLatestReportsByUser()
    console.log(users)
    
    return (
    <div className="carousel">
      {users.map(user => (
        <div key={user.id} className="card">
          <h3>{user.username}</h3>

          <p className="period">
            {user.username}
          </p>

          <p className="content">
            {user.username}
          </p>
        </div>
      ))}
    </div>
  );
}