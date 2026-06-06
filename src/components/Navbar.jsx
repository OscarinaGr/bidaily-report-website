import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <div>
            <Link to="/">Dashboard</Link>
            <Link to="/add">Add Report</Link>
            <Link to="/history">History</Link>
            <Link to="/profile">Profile</Link>
        </div>
    )
}