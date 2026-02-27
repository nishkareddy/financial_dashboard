import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';

export default function ExpenseRow({ expense, onEdit, onDelete }) {
  return (
    <tr>
      <td>{formatDate(expense.date)}</td>
      <td>
        <span
          className="category-dot"
          style={{ backgroundColor: expense.category_color }}
        ></span>
        {expense.category_name}
      </td>
      <td>{expense.description || '-'}</td>
      <td className="amount">{formatCurrency(expense.amount)}</td>
      <td className="actions">
        <button className="btn-icon" onClick={() => onEdit(expense)} title="Edit">
          &#9998;
        </button>
        <button className="btn-icon btn-icon-danger" onClick={() => onDelete(expense)} title="Delete">
          &#128465;
        </button>
      </td>
    </tr>
  );
}
