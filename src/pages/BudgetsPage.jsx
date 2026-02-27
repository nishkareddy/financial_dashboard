import { useState } from 'react';
import useCategories from '../hooks/useCategories';
import useBudgets from '../hooks/useBudgets';
import MonthYearPicker from '../components/common/MonthYearPicker';
import BudgetManager from '../components/budgets/BudgetManager';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getCurrentMonth, getCurrentYear } from '../utils/formatDate';

export default function BudgetsPage() {
  const [month, setMonth] = useState(getCurrentMonth());
  const [year, setYear] = useState(getCurrentYear());
  const { categories } = useCategories();
  const { budgets, loading, saveBudget } = useBudgets(month, year);

  const handleMonthYearChange = (m, y) => {
    setMonth(m);
    setYear(y);
  };

  return (
    <div className="page budgets-page">
      <div className="page-header">
        <h1>Budgets</h1>
        <MonthYearPicker month={month} year={year} onChange={handleMonthYearChange} />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <BudgetManager
          categories={categories}
          budgets={budgets}
          onSave={saveBudget}
        />
      )}
    </div>
  );
}
