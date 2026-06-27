import { useQuery } from "@tanstack/react-query";
import { getGroup } from "../services/groupsService";

export function useGroup(id) {
  return useQuery({
    queryKey: ["group", id],
    queryFn: () => getGroup(id),
    enabled: !!id,
  });
}