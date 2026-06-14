import { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboard.service";

export default function useDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        setLoading(true);

        const response = await getDashboardData();

        setData(response);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  return {
    data,
    loading,
    error,
  };
}