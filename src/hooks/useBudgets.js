import { useState, useEffect, useCallback } from 'react';
import * as budgetsApi from '../api/budgets';

export default function useBudgets(month, year) {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBudgets = useCallback(async () => {
    if (!month || !year) return;
    setLoading(true);
    try {
      const data = await budgetsApi.getBudgets({ month, year });
      setBudgets(data);
    } catch (err) {
      console.error('Failed to fetch budgets:', err);
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  const saveBudget = async (categoryId, amount) => {
    await budgetsApi.upsertBudget({
      category_id: categoryId,
      month,
      year,
      amount,
    });
    fetchBudgets();
  };

  const removeBudget = async (id) => {
    await budgetsApi.deleteBudget(id);
    fetchBudgets();
  };

  return { budgets, loading, saveBudget, removeBudget, refetch: fetchBudgets };
}
