import { Link } from "react-router-dom"
import styles from "./Group.module.css"
import { useCurrentUser } from "../hooks/useCurrentUser"
import { useGroupByUser } from "../hooks/useGroupByUser"
import errorStringing from "../utils/errorUtils";

export default function Group() {
    const user = useCurrentUser();
    const { group, loading, error, refetch } = useGroupByUser(user?.id);

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error: {errorStringing(error)}</p>

    return <div>
        {group? (
            <div>
                <h1>{group.name}</h1>
            </div>
        ) : (
        <div>
            <p>You are not in any group</p>
            <Link className={styles.makeGroup} to="/group/add">
                Make A Group
            </Link>
        </div>)}
    </div>
}