import BudgetRow from './BudgetRow';

export default function BudgetManager({ categories, budgets, onSave }) {
  // Map budgets by category_id for easy lookup
  const budgetMap = {};
  budgets.forEach((b) => {
    budgetMap[b.category_id] = b;
  });

  return (
    <div className="budget-manager">
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Budget Amount</th>
            <th>Current</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <BudgetRow
              key={cat.id}
              category={cat}
              budget={budgetMap[cat.id] || null}
              onSave={onSave}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
