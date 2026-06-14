// Mock Dashboard Data
const mockDashboardData = {
  balance: 25000,
  totalIncome: 50000,
  totalExpense: 25000,
  chart: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    income: [5000, 7000, 9000, 11000, 8000, 10000],
    expense: [3000, 4500, 5000, 6000, 3500, 3000],
  },
};

export const getDashboardData = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDashboardData);
    }, 300); // Simulate API delay
  });
};