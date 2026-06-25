import { useState, useEffect } from "react";
import { getLatestReports } from "../services/entriesService";

export function useLatestReports(limit = 20) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getLatestReports(limit);
      setReports(data || []);
    })();
  }, [limit]);

  return reports;
}
