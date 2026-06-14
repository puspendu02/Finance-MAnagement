import { useEffect, useState } from "react";
import {
  getCategoryInsights,
  getMonthlyInsights,
} from "../services/insights.service";

export default function useInsights() {
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchInsights() {
      try {
        setLoading(true);

        const [category, monthly] = await Promise.all([
          getCategoryInsights(),
          getMonthlyInsights(),
        ]);

        setCategoryData(category);
        setMonthlyData(monthly);
      } catch (err) {
        setError(err.message || "Failed to load insights");
      } finally {
        setLoading(false);
      }
    }

    fetchInsights();
  }, []);

  return {
    categoryData,
    monthlyData,
    loading,
    error,
  };
}