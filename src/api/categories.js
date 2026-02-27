import client from './client';

export const getCategories = async () => {
  const { data } = await client.get('/categories');
  return data;
};

export const createCategory = async (category) => {
  const { data } = await client.post('/categories', category);
  return data;
};
