// dashboard/components/activity-panel.tsx
import { Card } from '@/components/ui/card';

const dummyActivities = ['📦 Shipment #REQ3321 created', '✅ Order #ORD2201 confirmed', '✉️ Message from Carrier #C1982', '🕓 ETA updated for #ORD2201'];

export default function ActivityPanel() {
  return (
    <Card className="h-full w-full !shadow-none border border-base-300">
      <div className="text-sm font-semibold px-4 pt-4">Activity Feed</div>
      <ul className="p-4 text-xs text-base-content/70 space-y-1">
        {dummyActivities.map((act, i) => (
          <li key={i}>• {act}</li>
        ))}
      </ul>
    </Card>
  );
}
