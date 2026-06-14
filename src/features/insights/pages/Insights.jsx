import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

import useInsights from "../hooks/useInsights";
import "../styles/insights.scss";

export default function Insights() {
  const {
    categoryData,
    monthlyData,
    loading,
    error,
  } = useInsights();

  if (loading) {
    return <div className="insights">Loading...</div>;
  }

  if (error) {
    return <div className="insights">Error: {error}</div>;
  }

  return (
    <div className="insights">
      <h2>Insights</h2>

      <div className="insights__charts">

        {/* Category-wise Spending */}
        <div className="chart">
          <h4>Category-wise Spending</h4>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#ff8019"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Income vs Expense */}
        <div className="chart">
          <h4>Monthly Income vs Expense</h4>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="monthName" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="income"
                stroke="#22c55e"
                strokeWidth={3}
              />

              <Line
                type="monotone"
                dataKey="expense"
                stroke="#ef4444"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}