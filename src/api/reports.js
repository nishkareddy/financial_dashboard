import client from './client';

export const getSpendingByCategory = async (params = {}) => {
  const { data } = await client.get('/reports/spending-by-category', { params });
  return data;
};

export const getBudgetVsActual = async (params = {}) => {
  const { data } = await client.get('/reports/budget-vs-actual', { params });
  return data;
};

export const getMonthlyTrend = async (params = {}) => {
  const { data } = await client.get('/reports/monthly-trend', { params });
  return data;
};

export const getSummary = async (params = {}) => {
  const { data } = await client.get('/reports/summary', { params });
  return data;
};
