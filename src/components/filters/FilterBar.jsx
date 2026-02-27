import CategoryFilter from './CategoryFilter';
import DateRangeFilter from './DateRangeFilter';

export default function FilterBar({ categories, filters, updateFilter, clearFilters }) {
  const hasFilters = filters.category_id || filters.start_date || filters.end_date;

  return (
    <div className="filter-bar">
      <CategoryFilter
        categories={categories}
        value={filters.category_id}
        onChange={(val) => updateFilter('category_id', val)}
      />
      <DateRangeFilter
        startDate={filters.start_date}
        endDate={filters.end_date}
        onStartChange={(val) => updateFilter('start_date', val)}
        onEndChange={(val) => updateFilter('end_date', val)}
      />
      {hasFilters && (
        <button className="btn btn-secondary btn-sm" onClick={clearFilters}>
          Clear Filters
        </button>
      )}
    </div>
  );
}
