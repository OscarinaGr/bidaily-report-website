import { useQuery } from "@tanstack/react-query";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { getLastCompletedPeriodReportsByUser } from "../../services/entriesService.js";

import styles from "./ReportOverview.module.css";
import ReportOverviewCard from "./ReportOverviewCard.jsx";

import { Loading } from "../common/Loading.jsx";
import { ErrorMessage } from "../common/ErrorMessage.jsx";

export default function ReportOverview() {
  const { data: user } = useCurrentUser();

  const {
    data,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["reportOverview", user?.id],
    queryFn: () => getLastCompletedPeriodReportsByUser(user.id),
    enabled: !!user?.id,
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      <h2>{data?.periodLabel}</h2>

      <div className={styles.carousel}>
        {data?.data?.map((user) => (
          <ReportOverviewCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}