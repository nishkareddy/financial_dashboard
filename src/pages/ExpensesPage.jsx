import { useState } from 'react';
import useExpenses from '../hooks/useExpenses';
import useCategories from '../hooks/useCategories';
import useFilters from '../hooks/useFilters';
import FilterBar from '../components/filters/FilterBar';
import ExpenseList from '../components/expenses/ExpenseList';
import ExpenseForm from '../components/expenses/ExpenseForm';
import ConfirmDialog from '../components/common/ConfirmDialog';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function ExpensesPage() {
  const { categories } = useCategories();
  const { filters, updateFilter, clearFilters, toQueryParams } = useFilters();
  const {
    expenses, total, page, pages, loading,
    setPage, addExpense, editExpense, removeExpense,
  } = useExpenses(toQueryParams());

  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deletingExpense, setDeletingExpense] = useState(null);

  const handleAdd = () => {
    setEditingExpense(null);
    setShowForm(true);
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleSave = async (data) => {
    if (editingExpense) {
      await editExpense(editingExpense.id, data);
    } else {
      await addExpense(data);
    }
    setShowForm(false);
    setEditingExpense(null);
  };

  const handleDelete = async () => {
    if (deletingExpense) {
      await removeExpense(deletingExpense.id);
      setDeletingExpense(null);
    }
  };

  return (
    <div className="page expenses-page">
      <div className="page-header">
        <h1>Expenses</h1>
        <button className="btn btn-primary" onClick={handleAdd}>
          + Add Expense
        </button>
      </div>

      <FilterBar
        categories={categories}
        filters={filters}
        updateFilter={updateFilter}
        clearFilters={clearFilters}
      />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <ExpenseList
          expenses={expenses}
          page={page}
          pages={pages}
          total={total}
          onPageChange={setPage}
          onEdit={handleEdit}
          onDelete={(expense) => setDeletingExpense(expense)}
        />
      )}

      {showForm && (
        <ExpenseForm
          categories={categories}
          expense={editingExpense}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingExpense(null);
          }}
        />
      )}

      {deletingExpense && (
        <ConfirmDialog
          message={`Delete expense of $${deletingExpense.amount} for "${deletingExpense.category_name}"?`}
          onConfirm={handleDelete}
          onCancel={() => setDeletingExpense(null)}
        />
      )}
    </div>
  );
}
