import { useQuery } from "@tanstack/react-query";
import { getLatestReports } from "../services/entriesService";
import { useCurrentUser } from "./useCurrentUser";

export function useLatestReports(limit = 20) {
  const { data: user } = useCurrentUser();

  return useQuery({
    queryKey: ["latestReports", user?.id, limit],
    queryFn: () => getLatestReports(user.id, limit),
    enabled: Boolean(user?.id),
  });
}