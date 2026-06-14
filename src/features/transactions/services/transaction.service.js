// =========================
// Mock Transactions Service
// =========================

const mockTransactions = [
  {
    _id: "1",
    title: "Salary",
    amount: 50000,
    type: "income",
    category: "Salary",
    date: "2026-06-01",
  },
  {
    _id: "2",
    title: "Groceries",
    amount: 2500,
    type: "expense",
    category: "Food",
    date: "2026-06-03",
  },
  {
    _id: "3",
    title: "Electricity Bill",
    amount: 1800,
    type: "expense",
    category: "Bills",
    date: "2026-06-05",
  },
  {
    _id: "4",
    title: "Freelance Project",
    amount: 12000,
    type: "income",
    category: "Freelance",
    date: "2026-06-08",
  },
  {
    _id: "5",
    title: "Movie",
    amount: 600,
    type: "expense",
    category: "Entertainment",
    date: "2026-06-10",
  },
];

let transactions = [...mockTransactions];

// Get Transactions
export const getTransactions = async (filters = {}) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  let result = [...transactions];

  // Search
  if (filters.search) {
    result = result.filter((item) =>
      item.title
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    );
  }

  // Type
  if (filters.type) {
    result = result.filter(
      (item) => item.type === filters.type
    );
  }

  // Category
  if (filters.category) {
    result = result.filter(
      (item) =>
        item.category.toLowerCase() ===
        filters.category.toLowerCase()
    );
  }

  return result;
};

// Create Transaction
export const createTransaction = async (transaction) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const newTransaction = {
    _id: Date.now().toString(),
    ...transaction,
  };

  transactions.unshift(newTransaction);

  return newTransaction;
};

// Delete Transaction
export const deleteTransaction = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  transactions = transactions.filter(
    (item) => item._id !== id
  );

  return {
    success: true,
    message: "Transaction deleted successfully",
  };
};