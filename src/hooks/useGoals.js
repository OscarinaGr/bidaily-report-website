import { useQuery } from "@tanstack/react-query";
import { getGoalsByUser } from "../services/goalsService";
import { useCurrentUser } from "./useCurrentUser";

export function useGoals() {
  const { data: user } = useCurrentUser();
  const userId = user?.id;

  return useQuery({
    queryKey: ["goals", userId],
    queryFn: () => getGoalsByUser(userId),
    enabled: !!userId,
  });
}