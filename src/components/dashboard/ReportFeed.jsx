import { useLatestReports } from '../../hooks/useLatestReports.js';
import ReportFeedCard from './ReportFeedCard.jsx'

export default function ReportFeed() {
    const data = useLatestReports();
    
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