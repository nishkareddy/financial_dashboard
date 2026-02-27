import ExpenseRow from './ExpenseRow';
import EmptyState from '../common/EmptyState';

export default function ExpenseList({ expenses, page, pages, total, onPageChange, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return <EmptyState message="No expenses found. Add one to get started!" />;
  }

  return (
    <div className="expense-list">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <ExpenseRow
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
      {pages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {page} of {pages} ({total} total)
          </span>
          <button
            className="btn btn-sm"
            disabled={page >= pages}
            onClick={() => onPageChange(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
