import { useState } from 'react';
import useReports from '../hooks/useReports';
import MonthYearPicker from '../components/common/MonthYearPicker';
import SummaryCard from '../components/common/SummaryCard';
import SpendingPieChart from '../components/charts/SpendingPieChart';
import BudgetVsActualChart from '../components/charts/BudgetVsActualChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatCurrency } from '../utils/formatCurrency';
import { getCurrentMonth, getCurrentYear } from '../utils/formatDate';

export default function DashboardPage() {
  const [month, setMonth] = useState(getCurrentMonth());
  const [year, setYear] = useState(getCurrentYear());
  const { summary, spendingByCategory, budgetVsActual, loading } = useReports(month, year);

  const handleMonthYearChange = (m, y) => {
    setMonth(m);
    setYear(y);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <MonthYearPicker month={month} year={year} onChange={handleMonthYearChange} />
      </div>

      {summary && (
        <div className="summary-cards">
          <SummaryCard
            title="Total Spent"
            value={formatCurrency(summary.total_spent)}
            variant="primary"
          />
          <SummaryCard
            title="Total Budget"
            value={formatCurrency(summary.budget_total)}
            variant="info"
          />
          <SummaryCard
            title="Remaining"
            value={formatCurrency(summary.remaining)}
            variant={summary.remaining >= 0 ? 'success' : 'danger'}
          />
          <SummaryCard
            title="Expenses"
            value={summary.expense_count}
            subtitle={summary.top_category ? `Top: ${summary.top_category}` : null}
          />
        </div>
      )}

      <div className="charts-grid">
        <SpendingPieChart data={spendingByCategory} />
        <BudgetVsActualChart data={budgetVsActual} />
      </div>
    </div>
  );
}
