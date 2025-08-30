// dashboard/components/map-panel.tsx
import { Card } from '@/components/ui/card';

export default function MapPanel() {
  return (
    <Card className="h-full w-full !shadow-none border border-base-300">
      <div className="text-sm font-semibold px-4 pt-4">Live Map</div>
      <div className="p-4 text-xs text-base-content/60">
        {/* Replace with actual map implementation */}
        Map visualization goes here
      </div>
    </Card>
  );
}
