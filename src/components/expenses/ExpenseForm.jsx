import { useState, useEffect } from 'react';

export default function ExpenseForm({ categories, expense, onSave, onCancel }) {
  const [form, setForm] = useState({
    amount: '',
    category_id: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });

  useEffect(() => {
    if (expense) {
      setForm({
        amount: expense.amount,
        category_id: expense.category_id,
        date: expense.date,
        description: expense.description || '',
      });
    }
  }, [expense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || !form.category_id || !form.date) return;
    onSave({
      ...form,
      amount: parseFloat(form.amount),
      category_id: parseInt(form.category_id),
    });
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal expense-form" onClick={(e) => e.stopPropagation()}>
        <h3>{expense ? 'Edit Expense' : 'Add Expense'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Amount ($)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select
              value={form.category_id}
              onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Optional description"
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {expense ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
