import { Button, Drawer } from '@/components';
import { type FC, useEffect, useState } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

import { usePayable } from '@/services/payable/hooks';
import { PayableDetailHeader, PayableDetailBody } from './detail';
import { PaymentBody } from './payment';
import type { PayableData } from '../../actions/payable/component/type';

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const { showPayable, showPayableResult } = usePayable();
  const [data, setData] = useState<PayableData | any>(null);

  const [view, setView] = useState<string>('detail');

  useEffect(() => {
    showPayable(id);
  }, [id]);

  useEffect(() => {
    if (showPayableResult?.isSuccess) {
      setData(showPayableResult?.data?.data);
    }
  }, [showPayableResult]);

  if (!data) return null;

  return (
    <Drawer className="w-xl" open={true} onClose={onClose}>
      <Button variant="default" size="sm" styleType="ghost" onClick={onClose} className="mt-2">
        <LuArrowLeft /> Close
      </Button>
      <div className="flex flex-col h-screen text-xs bg-base">
        <div className="flex-1 py-6 space-y-6 bg-base overflow-y-auto">
          <PayableDetailHeader data={data} />

          <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
            <Button size="xs" variant="primary" className={view === 'detail' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => setView('detail')}>
              Details
            </Button>

            <Button size="xs" variant="primary" className={view === 'payment' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => setView('payment')}>
              See Payment
            </Button>
          </div>

          {view === 'detail' ? <PayableDetailBody data={data} /> : <PaymentBody id={id} />}
        </div>
      </div>
    </Drawer>
  );
};

export default DetailDrawer;
