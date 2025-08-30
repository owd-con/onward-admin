// dashboard/components/alert-panel.tsx
import { Card } from '@/components/ui/card';

const dummyAlerts = [
  { id: 1, type: 'Delay', message: 'Order #SH1234 delayed in transit.' },
  { id: 2, type: 'Mismatch', message: 'SLA not met for shipment #SH5678.' },
  { id: 3, type: 'Exception', message: 'Unexpected stop at checkpoint.' },
];

export default function AlertPanel() {
  return (
    <Card className="h-full w-full !shadow-none border border-base-300">
      <div className="text-sm font-semibold px-4 pt-4">Alerts & Exceptions</div>
      <ul className="p-4 space-y-2 text-xs text-base-content/70">
        {dummyAlerts.map((alert) => (
          <li key={alert.id} className="border-l-4 border-error pl-2">
            <div className="font-medium">{alert.type}</div>
            <div>{alert.message}</div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
