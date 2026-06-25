import { changelog } from "../assets/changelog"
import { ChangelogCard } from "./ChangelogCard"

export function Changelog() {
    return (
        <div>
            {changelog.map((cl) => (<ChangelogCard cl={cl} />))}
        </div>
    )
}