import { useState } from "react";
import { createTransaction } from "../services/transaction.service";
import {
  IndianRupee,
  Tag,
  FileText,
  Calendar,
} from "lucide-react";

import "../styles/addTransaction.scss";

export default function AddTransaction({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.amount || !form.category || !form.date) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      await createTransaction({
        ...form,
        amount: Number(form.amount),
      });

      onSuccess();
    } catch (error) {
      console.error("Error adding transaction:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal__content"
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Add Transaction</h3>

        <form onSubmit={handleSubmit}>

          {/* Title */}
          <div className="form-group">
            <label>Title</label>

            <div className="input-wrap">
              <FileText size={16} />

              <input
                type="text"
                name="title"
                placeholder="Salary, Grocery, Rent..."
                value={form.title}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Amount */}
          <div className="form-group">
            <label>Amount</label>

            <div className="input-wrap">
              <IndianRupee size={16} />

              <input
                type="number"
                name="amount"
                placeholder="Enter amount"
                value={form.amount}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>

          {/* Type */}
          <div className="form-group">
            <label>Type</label>

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          {/* Category */}
          <div className="form-group">
            <label>Category</label>

            <div className="input-wrap">
              <Tag size={16} />

              <input
                type="text"
                name="category"
                placeholder="Food, Salary, Bills..."
                value={form.category}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Date */}
          <div className="form-group">
            <label>Date</label>

            <div className="input-wrap">
              <Calendar size={16} />

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="actions">
            <button
              type="button"
              className="cancel"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Transaction"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}