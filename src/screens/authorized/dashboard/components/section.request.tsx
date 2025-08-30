// dashboard/components/map-panel.tsx
import { Card } from '@/components/ui/card';

export default function RequestSection() {
  return (
    <Card className="h-full w-full !shadow-none border border-base-300">
      <div className="grid grid-cols-2 text-center border-b border-base-200">
        <div className="stat">
          <div className="stat-title text-sm font-semibold">Active Requests</div>
          <div className="stat-value text-4xl">400</div>
        </div>
        <div className="stat">
          <div className="stat-title text-sm font-semibold">Total Requests</div>
          <div className="stat-value text-4xl">400</div>
        </div>
      </div>
    </Card>
  );
}
