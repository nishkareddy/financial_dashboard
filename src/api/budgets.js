import client from './client';

export const getBudgets = async (params = {}) => {
  const { data } = await client.get('/budgets', { params });
  return data;
};

export const upsertBudget = async (budget) => {
  const { data } = await client.post('/budgets', budget);
  return data;
};

export const updateBudget = async (id, budget) => {
  const { data } = await client.put(`/budgets/${id}`, budget);
  return data;
};

export const deleteBudget = async (id) => {
  await client.delete(`/budgets/${id}`);
};
