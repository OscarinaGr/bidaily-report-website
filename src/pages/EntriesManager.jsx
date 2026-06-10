import { Link, Outlet } from "react-router-dom";

export default function EntriesManager() {
    return(
        <div>
            <div>
                <Link className="entries-selector" to="/entries-manager/reports">Reports</Link>
                <Link className="entries-selector" to="/entries-manager/goals">Goals</Link>
            </div>

            <Outlet />
        </div>
    )
}