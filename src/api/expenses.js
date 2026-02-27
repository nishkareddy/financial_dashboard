import client from './client';

export const getExpenses = async (params = {}) => {
  const { data } = await client.get('/expenses', { params });
  return data;
};

export const getExpense = async (id) => {
  const { data } = await client.get(`/expenses/${id}`);
  return data;
};

export const createExpense = async (expense) => {
  const { data } = await client.post('/expenses', expense);
  return data;
};

export const updateExpense = async (id, expense) => {
  const { data } = await client.put(`/expenses/${id}`, expense);
  return data;
};

export const deleteExpense = async (id) => {
  await client.delete(`/expenses/${id}`);
};
