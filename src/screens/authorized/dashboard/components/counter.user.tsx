import { useDashboard } from '@/services/dashboard/hooks';
import { useEffect } from 'react';
import StatCard from './stat.card';

const CounterUser = () => {
  const { getUser, getUserResult, getCompany, getCompanyResult, getSubscribe, getSubscribeResult } = useDashboard();

  useEffect(() => {
    getUser({});
    getCompany({});
    getSubscribe({});
  }, []);

  const company = getCompanyResult?.data?.data || '0';
  const user = getUserResult?.data?.data || '0';
  const wlist = getSubscribeResult?.data?.data || '0';

  return (
    <div className="grid grid-cols-2 gap-4">
      <StatCard title="Total Users" values={user} desc="all time register" />
      <StatCard title="Waiting Lists" values={wlist} desc="submited" />
      <StatCard title="Total Shippers" values={company?.total_shipper} desc="all time register" />
      <StatCard title="Total Carriers" values={company?.total_carrier} desc="all time register" />
    </div>
  );
};

export default CounterUser;
