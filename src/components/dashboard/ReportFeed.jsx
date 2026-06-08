import { useLatestReports } from "../../services/entriesService"
import ReportFeedCard from './ReportFeedCard.jsx'

export default function ReportFeed() {
    const data = useLatestReports();

    console.log(data);

    return (
        <div>
            {data?.map((item) => (
                <div key={item.id}>
                    <ReportFeedCard report={item} />
                </div>
            ))}
        </div>
    )
}