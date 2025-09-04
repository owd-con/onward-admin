import type { RootState } from '@/services/reducer';
import { useSelector } from 'react-redux';

import { useDashboard } from '@/services/dashboard/hooks';
import { useEffect } from 'react';
import CounterInvoice from '../components/counter.invoice';
import CounterUser from '../components/counter.user';
import MapPanel from '../components/monitor.map';
import OrderSection from '../components/section.order';
import RequestSection from '../components/section.request';

const DashboardPage = () => {
  const name = useSelector((state: RootState) => state.auth?.session?.user?.first_name);
  const { getOrder, getOrderResult } = useDashboard();

  useEffect(() => {
    getOrder({});
  }, []);

  const data = getOrderResult?.data?.data || {};

  return (
    <div className="p-4 flex flex-col gap-4 h-full flex-1 min-h-0">
      <div className="grid grid-cols-2 gap-4 h-full">
        <div className="h-screen flex flex-col gap-4 pb-10">
          <div className="bg-base-100 border-b border-base-300 p-4 lg:p-6">
            <h1 className="text-2xl font-bold leading-8 flex gap-1">
              Welcome to Onward,<div className="!capitalize">{name}</div>
            </h1>
            <p className="text-sm font-normal text-base-content/50">See the latest updates, so you never miss a step.</p>
          </div>

          <div className="flex flex-1 flex-grow gap-4 min-h-0 h-full">
            <div className="w-1/2 flex flex-1 min-h-0 h-full">
              <RequestSection data={data?.active_request} summary={data?.summary} />
            </div>
            <div className="w-1/2 flex flex-1 min-h-0 h-full">
              <OrderSection data={data?.active_order} summary={data?.summary} />
            </div>
          </div>
        </div>

        <div className="h-screen flex flex-col gap-4 pb-10">
          <div className="grid grid-cols-2 gap-4">
            <CounterInvoice omset={data?.summary?.total_omset} />
            <CounterUser />
          </div>
          <div className="flex-grow ">
            <MapPanel data={data?.active_order} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
