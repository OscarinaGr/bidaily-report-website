import { useQuery } from "@tanstack/react-query";
import { getUsersWithoutGroup } from "../services/groupMembersService";

export function useUsersWithoutGroup() {
  return useQuery({
    queryKey: ["usersWithoutGroup"],
    queryFn: getUsersWithoutGroup,
  });
}