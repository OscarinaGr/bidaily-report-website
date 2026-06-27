import { useLatestReports } from "../../hooks/useLatestReports";
import ReportFeedCard from "./ReportFeedCard";
import { Loading } from "../common/Loading";
import { ErrorMessage } from "../common/ErrorMessage";

export default function ReportFeed() {
  const {
    data: reports = [],
    isLoading,
    error,
  } = useLatestReports();

  if (isLoading) return <Loading />;
  if (error) return <ErrorMessage />;

  return (
    <div>
      {reports.map((item) => (
        <ReportFeedCard
          key={item.id}
          report={item}
        />
      ))}
    </div>
  );
}