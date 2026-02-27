import { useState, useCallback } from 'react';

export default function useFilters(defaults = {}) {
  const [filters, setFilters] = useState({
    category_id: defaults.category_id || '',
    start_date: defaults.start_date || '',
    end_date: defaults.end_date || '',
  });

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({ category_id: '', start_date: '', end_date: '' });
  }, []);

  const toQueryParams = useCallback(() => {
    const params = {};
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== '' && v !== null && v !== undefined) params[k] = v;
    });
    return params;
  }, [filters]);

  return { filters, updateFilter, clearFilters, toQueryParams };
}
