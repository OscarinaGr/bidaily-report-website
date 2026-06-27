import { useState, useEffect } from 'react';

export function XxuseQuery(func, parameters) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function refetch() {
    try {
      setLoading(true);

      const result =
        parameters === undefined
          ? await func()
          : await func(parameters);

      setData(result);
      setError(null);
    } catch (err) {
      setError(err);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refetch();
  }, [parameters]);

  return {
    data,
    loading,
    error,
    refetch,
  };
}