import { useState, useEffect, useCallback } from 'react';
import * as reportsApi from '../api/reports';

export default function useReports(month, year) {
  const [summary, setSummary] = useState(null);
  const [spendingByCategory, setSpendingByCategory] = useState([]);
  const [budgetVsActual, setBudgetVsActual] = useState([]);
  const [monthlyTrend, setMonthlyTrend] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = useCallback(async () => {
    if (!month || !year) return;
    setLoading(true);
    try {
      const [summaryData, spendingData, budgetData] = await Promise.all([
        reportsApi.getSummary({ month, year }),
        reportsApi.getSpendingByCategory({ month, year }),
        reportsApi.getBudgetVsActual({ month, year }),
      ]);
      setSummary(summaryData);
      setSpendingByCategory(spendingData);
      setBudgetVsActual(budgetData);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  const fetchMonthlyTrend = useCallback(async (params = {}) => {
    try {
      const data = await reportsApi.getMonthlyTrend(params);
      setMonthlyTrend(data);
    } catch (err) {
      console.error('Failed to fetch monthly trend:', err);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  return {
    summary,
    spendingByCategory,
    budgetVsActual,
    monthlyTrend,
    loading,
    fetchDashboard,
    fetchMonthlyTrend,
  };
}
