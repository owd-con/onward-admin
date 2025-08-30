import { Button, Drawer } from '@/components';
import { type FC, useEffect, useState } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

import { useOrders } from '@/services/orders/hooks';
import type { CarrierData } from '../../directory/carrier/component/type';
import { OrderDetailBody, OrderDetailHeader, StatusTimeline } from './detail';

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const { showOrders, showOrdersResult } = useOrders();
  const [data, setData] = useState<CarrierData | any>(null);

  useEffect(() => {
    showOrders(id);
  }, [id]);

  useEffect(() => {
    if (showOrdersResult?.isSuccess) {
      setData(showOrdersResult?.data?.data);
    }
  }, [showOrdersResult]);

  if (!data) return null;

  return (
    <Drawer className="w-xl" open={true} onClose={onClose}>
      <Button variant="default" size="sm" styleType="ghost" onClick={onClose} className="mt-2">
        <LuArrowLeft /> Close
      </Button>
      <div className="flex flex-col h-screen text-xs bg-base">
        <div className="flex-1 py-6 space-y-6 bg-base overflow-y-auto">
          <OrderDetailHeader data={data} />

          <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
            <StatusTimeline documentStatus={data?.document_status} />
          </div>
          <OrderDetailBody data={data} />
        </div>
      </div>
    </Drawer>
  );
};

export default DetailDrawer;
