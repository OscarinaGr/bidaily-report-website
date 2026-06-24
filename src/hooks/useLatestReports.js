import { useState, useEffect } from "react";
import { getLatestReports } from "../services/entriesService";

export function useLatestReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getLatestReports();
      setReports(data || []);
    })();
  }, []);

  return reports;
}
