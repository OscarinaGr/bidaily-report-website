import { useEffect, useState } from 'react';
import { getMembersByGroup } from '../services/groupMembersService';

export function useMembersByGroup(groupId) {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function refetch() {
        if(!groupId) {
            setMembers([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const data = await getMembersByGroup(groupId);
            setMembers(data);
            setError(null);
        } catch (err) {
            setError(err);
            setMembers([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        refetch();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [groupId])

    return {
        members,
        loading,
        error,
        refetch
    }
}