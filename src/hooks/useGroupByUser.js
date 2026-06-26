import { useEffect, useState } from "react";
import { getGroupByUser } from "../services/groupsService";

export function useGroupByUser(userId) {
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function refetch() {
    if (!userId) {
      setGroup(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await getGroupByUser(userId);
      setGroup(data);
      setError(null);
    } catch (err) {
      setError(err);
      setGroup(null);
    } finally {
      setLoading(false);
    }
  }
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refetch();
  }, [userId]);

  return {
    group,
    loading,
    error,
    refetch,
  };
}