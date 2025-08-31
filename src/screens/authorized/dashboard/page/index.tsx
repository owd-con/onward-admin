import type { RootState } from '@/services/reducer';
import { useSelector } from 'react-redux';

import MapPanel from '../components/monitor.map';
import OrderSection from '../components/section.order';
import RequestSection from '../components/section.request';
import StatCard from '../components/stat.card';

const DashboardPage = () => {
  const name = useSelector((state: RootState) => state.auth?.session?.user?.first_name);

  return (
    <div className="p-4 flex flex-col gap-4 h-full">
      <div className="grid grid-cols-2 gap-4 h-full">
        <div className="h-screen flex flex-col gap-4 pb-10">
          <div className="bg-base-100 border-b border-base-300 p-4 lg:p-6">
            <h1 className="text-2xl font-bold leading-8 flex gap-1">
              Welcome to Onward,<div className="!capitalize">{name}</div>
            </h1>
            <p className="text-sm font-normal text-base-content/50">See the latest updates, so you never miss a step.</p>
          </div>

          <div className="flex flex-grow gap-4">
            <div className="w-1/2 h-full">
              <RequestSection />
            </div>
            <div className="w-1/2 h-full">
              <OrderSection />
            </div>
          </div>
        </div>

        <div className="h-screen flex flex-col gap-4 pb-10">
          <div className="grid grid-cols-2 gap-4">
            {/* Stat Cards Row 1 */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard title="Omset" values="200 IDR" desc="in millions" />
              <StatCard title="Receivable" values="200 IDR" desc="in millions" />
              <StatCard title="Payable" values="200 IDR" desc="in millions" />
              <StatCard title="Overdue" values="200 IDR" desc="in millions" />
            </div>

            {/* Stat Cards Row 2 */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard title="Total Users" values="200" desc="all time register" />
              <StatCard title="Total Shippers" values="200" desc="all time register" />
              <StatCard title="Total Carriers" values="200" desc="all time register" />
              <StatCard title="Waiting Lists" values="200" desc="all time register" />
            </div>
          </div>
          <div className="flex-grow">
            <MapPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
