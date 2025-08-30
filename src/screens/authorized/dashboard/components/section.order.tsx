// dashboard/components/map-panel.tsx
import { Card } from '@/components/ui/card';

import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

export const data = {
  labels: ['Sea', 'Air', 'Road'],
  datasets: [
    {
      label: '# of Orders',
      data: [12, 19, 3],
      backgroundColor: ['rgba(54, 162, 235, 0.2)', 'rgba(255, 159, 64, 0.2)', 'rgba(75, 192, 192, 0.2)'],
      borderColor: ['rgba(54, 162, 235, 1)', 'rgba(255, 159, 64, 1)', 'rgba(75, 192, 192, 1)'],
      borderWidth: 1,
    },
  ],
};

// const options = {
//   plugins: {
//     datalabels: {
//       display: false, // This disables the data labels
//     },
//     legend: {
//       display: false, // You can keep the legend if desired
//     },
//   },
// };

export default function OrderSection() {
  return (
    <Card className="h-full w-full !shadow-none border border-base-300">
      <div className="grid grid-cols-2 text-center border-b border-base-200">
        <div className="stat">
          <div className="stat-title text-sm font-semibold">Active Orders</div>
          <div className="stat-value text-4xl">400</div>
        </div>
        <div className="stat">
          <div className="stat-title text-sm font-semibold">Total Orders</div>
          <div className="stat-value text-4xl">400</div>
        </div>
      </div>
    </Card>
  );
}
