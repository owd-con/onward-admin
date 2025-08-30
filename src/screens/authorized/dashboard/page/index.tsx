// dashboard/components/section-kpi.tsx
import type { RootState } from '@/services/reducer';
import { useSelector } from 'react-redux';
import ActivityPanel from '../components/monitor.activity';
import AlertPanel from '../components/monitor.alert';
import MapPanel from '../components/monitor.map';
import OrderSection from '../components/section.order';
import RequestSection from '../components/section.request';
import StatCard from '../components/stat.card';

const DashboardPage = () => {
  const name = useSelector((state: RootState) => state.auth?.session?.user?.first_name);

  return (
    <div className="lg:flex flex-col gap-4 p-4 h-full overflow-scroll">
      <div className="grid grid-cols-2 gap-4 h-full">
        <div className="grid grid-cols-1 grid-rows-6 gap-4">
          <div className="grid grid-cols-4 h-fit gap-4">
            <div className="bg-base-100 border-b border-base-300 p-4 lg:p-6 col-span-4">
              <h1 className="text-2xl font-bold leading-8 flex gap-1">
                Welcome to Onward,<div className="!capitalize"> {name}</div>
              </h1>
              <p className="text-sm font-normal leading-5 text-base-content/50">See the latest updates, so you never miss a step.</p>
            </div>
            <StatCard title="Omset" position="text-center" values="200 IDR" desc="dalam satuan juta" />
            <StatCard title="Receivable" position="text-center" values="200 IDR" desc="dalam satuan juta" />
            <StatCard title="Payable" position="text-center" values="200 IDR" desc="dalam satuan juta" />
            <StatCard title="Overdue" position="text-center" values="200 IDR" desc="dalam satuan juta" />
            <StatCard title="Total Users" position="text-center" values="200" />
            <StatCard title="Total Shippers" position="text-center" values="200" />
            <StatCard title="Total Carriers" position="text-center" values="200" />
            <StatCard title="Waiting Lists" position="text-center" values="200" />
          </div>
          <div className="grid grid-cols-2 row-span-4 gap-4 h-full">
            <RequestSection />
            <OrderSection />
          </div>
        </div>

        <div className="grid grid-cols-2 grid-rows-5 gap-4 h-full">
          <div className="col-span-2 row-span-2">
            <MapPanel />
          </div>
          <div className="row-span-1">
            <AlertPanel />
          </div>
          <div className="row-span-1">
            <ActivityPanel />
          </div>
        </div>
      </div>
    </div>
  );
};
export default DashboardPage;
