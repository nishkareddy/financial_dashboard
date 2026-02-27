import { useState } from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

export default function BudgetRow({ category, budget, onSave }) {
  const [amount, setAmount] = useState(budget ? budget.amount : '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (amount === '' || parseFloat(amount) < 0) return;
    setSaving(true);
    try {
      await onSave(category.id, parseFloat(amount));
    } finally {
      setSaving(false);
    }
  };

  return (
    <tr>
      <td>
        <span
          className="category-dot"
          style={{ backgroundColor: category.color }}
        ></span>
        {category.name}
      </td>
      <td>
        <input
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="budget-input"
          placeholder="0.00"
        />
      </td>
      <td>{budget ? formatCurrency(budget.amount) : '-'}</td>
      <td>
        <button
          className="btn btn-primary btn-sm"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </td>
    </tr>
  );
}
