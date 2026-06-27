import { getMembersByGroup } from '../services/groupMembersService';
import { useQuery } from '@tanstack/react-query';

export function useMembersByGroup(groupId) {
  return useQuery({
    queryKey: ["members", groupId],
    queryFn: () => getMembersByGroup(groupId),
    enabled: !!groupId,
  });
}