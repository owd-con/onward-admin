import { Button, Drawer, useEnigmaUI } from '@/components';
import { type FC, useEffect, useState } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

import { usePayable } from '@/services/payable/hooks';
import { PayableDetailHeader, PayableDetailBody } from './detail';
import { PaymentBody } from './payment';
import type { PayableData } from '../../actions/payable/component/type';
import PaymentForm from '../../actions/payable/component/form/payment';
import { useSelector } from 'react-redux';
import type { RootState } from '@/services/store';

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

  const { openModal, closeModal } = useEnigmaUI();

  const { showPayable, showPayableResult } = usePayable();
  const [data, setData] = useState<PayableData | any>(null);

  const [view, setView] = useState<string>('detail');

  const handlePayment = () => {
    openModal({
      id: "payment-payable",
      content: (
        <PaymentForm
          payable={data}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  const onLoad = () => {
    showPayable(id);
  }

  useEffect(() => {
    onLoad();
  }, [id]);

  useEffect(() => {
    if (showPayableResult?.isSuccess) {
      setData(showPayableResult?.data?.data);
    }
  }, [showPayableResult]);

  useEffect(() => {
    if (fallback !== '') {
      onLoad();
    }
  }, [fallback])

  if (!data) return null;

  return (
    <Drawer className="w-xl flex flex-col" open={true} onClose={onClose} closeOnOutsideClick={false}>
      <div className="flex">
        <Button variant="default" size="sm" styleType="ghost" onClick={onClose} className="mt-2 text-right">
          <LuArrowLeft /> Close
        </Button>
      </div>
      <div className="flex-1 py-6 space-y-6 overflow-y-auto text-xs bg-base">
        <PayableDetailHeader data={data} />

        <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
          <Button size="xs" variant="primary" className={view === 'detail' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => setView('detail')}>
            Details
          </Button>

          <Button size="xs" variant="primary" className={view === 'payment' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => setView('payment')}>
            See Payment
          </Button>
        </div>

        {view === 'detail' ? <PayableDetailBody data={data} /> : <PaymentBody id={id} loadPayable={onLoad} />}
      </div>
      {data?.payment_status !== 'paid' && (
        <div className="p-4 flex gap-3 border-t border-base-200">
          <Button variant='info' size="sm" onClick={handlePayment} className="w-full">
            Pay
          </Button>
        </div>
      )}
    </Drawer>
  );
};

export default DetailDrawer;
