import { useState } from "react";
import useTransactions from "../hooks/useTransactions";
import AddTransaction from "../components/AddTransaction";

import "../styles/transactions.scss";

export default function Transactions() {
  const {
    transactions = [],
    filters,
    loading,
    error,
    handleDelete,
    handleFilterChange,
    refetch,
  } = useTransactions();

  const [showModal, setShowModal] = useState(false);

  // Ensure transactions is always an array
  const transactionList = Array.isArray(transactions)
    ? transactions
    : [];

  if (loading) {
    return <div className="transactions">Loading...</div>;
  }

  if (error) {
    return <div className="transactions">Error: {error}</div>;
  }

  return (
    <div className="transactions">
      <h2>Transactions</h2>

      {/* Filters */}
      <div className="transactions__filters">
        <input
          type="text"
          placeholder="Search..."
          value={filters.search}
          onChange={(e) =>
            handleFilterChange("search", e.target.value)
          }
        />

        <select
          value={filters.type}
          onChange={(e) =>
            handleFilterChange("type", e.target.value)
          }
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) =>
            handleFilterChange("category", e.target.value)
          }
        >
          <option value="">All Categories</option>
          <option value="Food">Food</option>
          <option value="Bills">Bills</option>
          <option value="Shopping">Shopping</option>
          <option value="Travel">Travel</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Salary">Salary</option>
          <option value="Freelance">Freelance</option>
        </select>

        <button onClick={() => setShowModal(true)}>
          Add Transaction
        </button>
      </div>

      {/* Table */}
      <div className="transactions__table">
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Type</th>
              <th>Category</th>
              <th>Title</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {transactionList.length > 0 ? (
              transactionList.map((transaction) => (
                <tr key={transaction._id}>
                  <td>₹{transaction.amount}</td>
                  <td>{transaction.type}</td>
                  <td>{transaction.category}</td>
                  <td>{transaction.title}</td>
                  <td>
                    {new Date(transaction.date).toLocaleDateString()}
                  </td>
                  <td>
                    <button
                      className="delete"
                      onClick={() =>
                        handleDelete(transaction._id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>No transactions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <AddTransaction
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            refetch();
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}