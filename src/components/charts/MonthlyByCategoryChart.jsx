import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import EmptyState from '../common/EmptyState';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function MonthlyByCategoryChart({ data: trendData }) {
  if (!trendData || trendData.length === 0) {
    return <EmptyState message="No data available" />;
  }

  // Build one dataset per category
  const categoryMap = {};
  trendData.forEach((month) => {
    (month.by_category || []).forEach((cat) => {
      if (!categoryMap[cat.category_name]) {
        categoryMap[cat.category_name] = {
          label: cat.category_name,
          color: cat.category_color,
          data: [],
        };
      }
    });
  });

  const labels = trendData.map((d) => d.label);
  const datasets = Object.values(categoryMap).map((cat) => ({
    label: cat.label,
    data: trendData.map((month) => {
      const found = (month.by_category || []).find(
        (c) => c.category_name === cat.label
      );
      return found ? found.total : 0;
    }),
    backgroundColor: cat.color,
  }));

  const data = { labels, datasets };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(2)}`,
        },
      },
    },
    scales: {
      x: { stacked: true },
      y: {
        stacked: true,
        beginAtZero: true,
        ticks: { callback: (v) => `$${v}` },
      },
    },
  };

  return (
    <div className="chart-container">
      <h3>Monthly Spending by Category</h3>
      <div className="chart-wrapper chart-wrapper-tall">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
