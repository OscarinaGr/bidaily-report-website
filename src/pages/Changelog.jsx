import { changelog } from "../assets/changelog"
import { ChangelogCard } from "./ChangelogCard"

export function Changelog() {
    return (
        <div>
            {changelog.map((cl) => (<ChangelogCard key={cl.version} cl={cl} />))}
        </div>
    )
}