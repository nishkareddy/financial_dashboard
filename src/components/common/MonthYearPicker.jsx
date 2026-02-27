import { monthNames } from '../../utils/monthNames';

export default function MonthYearPicker({ month, year, onChange }) {
  const years = [];
  const currentYear = new Date().getFullYear();
  for (let y = currentYear - 5; y <= currentYear + 1; y++) {
    years.push(y);
  }

  return (
    <div className="month-year-picker">
      <select
        value={month}
        onChange={(e) => onChange(Number(e.target.value), year)}
      >
        {monthNames.map((name, i) => (
          <option key={i} value={i + 1}>
            {name}
          </option>
        ))}
      </select>
      <select
        value={year}
        onChange={(e) => onChange(month, Number(e.target.value))}
      >
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}
