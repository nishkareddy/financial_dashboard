import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import EmptyState from '../common/EmptyState';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SpendingPieChart({ data: reportData }) {
  if (!reportData || reportData.length === 0) {
    return <EmptyState message="No spending data for this period" />;
  }

  const total = reportData.reduce((sum, d) => sum + d.total, 0);

  const data = {
    labels: reportData.map((d) => d.category_name),
    datasets: [
      {
        data: reportData.map((d) => d.total),
        backgroundColor: reportData.map((d) => d.category_color),
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const pct = ((ctx.parsed / total) * 100).toFixed(1);
            return `${ctx.label}: $${ctx.parsed.toFixed(2)} (${pct}%)`;
          },
        },
      },
    },
    cutout: '60%',
  };

  return (
    <div className="chart-container">
      <h3>Spending by Category</h3>
      <div className="chart-wrapper">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}
