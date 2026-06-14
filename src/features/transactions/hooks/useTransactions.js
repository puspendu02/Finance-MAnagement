import { useEffect, useState } from "react";
import {
  getTransactions,
  deleteTransaction,
} from "../services/transaction.service";

export default function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    type: "",
    category: "",
  });

  // Fetch Transactions
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getTransactions(filters);

      console.log("Transactions:", data);
      console.log("Is Array:", Array.isArray(data));

      // Always keep transactions as an array
      setTransactions(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch Error:", err);
      setTransactions([]);
      setError(err.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [filters]);

  // Delete Transaction
  const handleDelete = async (id) => {
    try {
      setLoading(true);

      await deleteTransaction(id);

      await fetchTransactions();
    } catch (err) {
      console.error("Delete Error:", err);
      setError(err.message || "Failed to delete transaction");
    } finally {
      setLoading(false);
    }
  };

  // Update Filters
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return {
    transactions,
    filters,
    loading,
    error,
    handleDelete,
    handleFilterChange,
    refetch: fetchTransactions,
  };
}