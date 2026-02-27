import { useState, useEffect, useCallback } from 'react';
import * as expensesApi from '../api/expenses';

export default function useExpenses(filterParams = {}) {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(0);
  const [loading, setLoading] = useState(true);

  const filterKey = JSON.stringify(filterParams);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const data = await expensesApi.getExpenses({
        ...filterParams,
        page,
        per_page: 20,
      });
      setExpenses(data.expenses);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error('Failed to fetch expenses:', err);
    } finally {
      setLoading(false);
    }
  }, [filterKey, page]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filterKey]);

  const addExpense = async (expense) => {
    await expensesApi.createExpense(expense);
    fetchExpenses();
  };

  const editExpense = async (id, expense) => {
    await expensesApi.updateExpense(id, expense);
    fetchExpenses();
  };

  const removeExpense = async (id) => {
    await expensesApi.deleteExpense(id);
    fetchExpenses();
  };

  return {
    expenses,
    total,
    page,
    pages,
    loading,
    setPage,
    addExpense,
    editExpense,
    removeExpense,
    refetch: fetchExpenses,
  };
}
