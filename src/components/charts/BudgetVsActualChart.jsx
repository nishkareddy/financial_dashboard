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

export default function BudgetVsActualChart({ data: reportData }) {
  if (!reportData || reportData.length === 0) {
    return <EmptyState message="No budget data. Set budgets to see this chart." />;
  }

  const data = {
    labels: reportData.map((d) => d.category_name),
    datasets: [
      {
        label: 'Budget',
        data: reportData.map((d) => d.budget_amount),
        backgroundColor: '#36A2EB',
      },
      {
        label: 'Actual',
        data: reportData.map((d) => d.actual_amount),
        backgroundColor: reportData.map((d) =>
          d.actual_amount > d.budget_amount ? '#FF6384' : '#4BC0C0'
        ),
      },
    ],
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: $${ctx.parsed.x.toFixed(2)}`,
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: { callback: (v) => `$${v}` },
      },
    },
  };

  return (
    <div className="chart-container">
      <h3>Budget vs Actual</h3>
      <div className="chart-wrapper chart-wrapper-tall">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
