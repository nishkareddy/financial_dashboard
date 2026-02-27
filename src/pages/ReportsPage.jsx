import { useState, useEffect } from 'react';
import useReports from '../hooks/useReports';
import MonthlyTrendChart from '../components/charts/MonthlyTrendChart';
import MonthlyByCategoryChart from '../components/charts/MonthlyByCategoryChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getCurrentYear } from '../utils/formatDate';

export default function ReportsPage() {
  const [year, setYear] = useState(getCurrentYear());
  const { monthlyTrend, fetchMonthlyTrend } = useReports(null, null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchMonthlyTrend({ year });
      setLoading(false);
    };
    load();
  }, [year, fetchMonthlyTrend]);

  const years = [];
  const currentYear = new Date().getFullYear();
  for (let y = currentYear - 5; y <= currentYear + 1; y++) {
    years.push(y);
  }

  return (
    <div className="page reports-page">
      <div className="page-header">
        <h1>Reports</h1>
        <div className="year-picker">
          <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="charts-stack">
          <MonthlyTrendChart data={monthlyTrend} />
          <MonthlyByCategoryChart data={monthlyTrend} />
        </div>
      )}
    </div>
  );
}
