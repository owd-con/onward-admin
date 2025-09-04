import { Card } from '@/components/ui/card';
import clsx from 'clsx';

interface StatCardProps {
  title: string;
  values: string;
  position?: string;
  desc?: string;
}

const StatCard = ({ title, values, position, desc }: StatCardProps) => {
  return (
    <Card className={clsx('w-full !shadow-none border border-base-300 ', position)}>
      <div className="stat">
        <div className="stat-title text-sm font-semibold">{title}</div>
        <div className="stat-value text-4xl whitespace-normal">{values}</div>
        {desc && <div className="stat-desc">{desc}</div>}
      </div>
    </Card>
  );
};

export default StatCard;
