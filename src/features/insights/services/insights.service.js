// Mock Category Data
const mockCategoryData = [
  { name: "Food", value: 8500 },
  { name: "Shopping", value: 6500 },
  { name: "Travel", value: 4000 },
  { name: "Bills", value: 3000 },
  { name: "Salary", value: 50000 },
];

// Mock Monthly Data
const mockMonthlyData = [
  { month: 1, monthName: "Jan", income: 5000, expense: 3000 },
  { month: 2, monthName: "Feb", income: 7000, expense: 4500 },
  { month: 3, monthName: "Mar", income: 9000, expense: 5000 },
  { month: 4, monthName: "Apr", income: 11000, expense: 6000 },
  { month: 5, monthName: "May", income: 8000, expense: 3500 },
  { month: 6, monthName: "Jun", income: 10000, expense: 3000 },
];

export const getCategoryInsights = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCategoryData);
    }, 300);
  });
};

export const getMonthlyInsights = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockMonthlyData);
    }, 300);
  });
};