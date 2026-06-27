import { useQuery } from "@tanstack/react-query";
import { getGroupByUser } from "../services/groupsService";

export function useGroupByUser(userId) {
  return useQuery({
    queryKey: ["groupByUser", userId],
    queryFn: () => getGroupByUser(userId),
    enabled: !!userId,
  });
}