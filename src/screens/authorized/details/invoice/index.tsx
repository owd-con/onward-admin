import { Button, Drawer, useEnigmaUI } from '@/components';
import { type FC, useEffect, useState } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

import { useReceivable } from '@/services/receivable/hooks';
import type { ReceivableData } from '../../transactions/invoice/component/type';
import { InvoiceDetailHeader, InvoiceDetailBody } from './detail';
import { PaymentBody } from './payment';
import PaymentForm from '../../transactions/invoice/component/form/payment';
import BankForm from '../../transactions/invoice/component/form/bank';

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const { openModal, closeModal } = useEnigmaUI();

  const { showReceivable, showReceivableResult } = useReceivable();
  const [data, setData] = useState<ReceivableData | any>(null);

  const [view, setView] = useState<string>('detail');

  const handleGateway = () => {
    openModal({
      id: "gateway-invoice",
      content: (
        <BankForm
          data={data}
          onSuccess={() => {
            setView('detail');
            closeModal();
            onLoad();
          }}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };


  const handlePayment = () => {
    openModal({
      id: "payment-invoice",
      content: (
        <PaymentForm
          receivable={data}
          onSuccess={() => {
            setView('payment');
            closeModal();
            onLoad();
          }}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  const onLoad = () => {
    showReceivable(id);
  }

  useEffect(() => {
    onLoad();
  }, [id]);

  useEffect(() => {
    if (showReceivableResult?.isSuccess) {
      setData(showReceivableResult?.data?.data);
    }
  }, [showReceivableResult]);

  if (!data) return null;

  return (
    <Drawer className="w-xl flex flex-col" open={true} onClose={onClose} closeOnOutsideClick={false}>
      <div className="flex">
        <Button variant="default" size="sm" styleType="ghost" onClick={onClose} className="mt-2 text-right">
          <LuArrowLeft /> Close
        </Button>
      </div>


      <div className="flex-1 py-6 space-y-6 overflow-y-auto text-xs bg-base">
        <InvoiceDetailHeader data={data} />

        <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
          <Button size="xs" variant="primary" className={view === 'detail' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => setView('detail')}>
            Details
          </Button>

          <Button size="xs" variant="primary" className={view === 'payment' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => setView('payment')}>
            See Payment
          </Button>
        </div>

        {view === 'detail' ? <InvoiceDetailBody data={data} /> : <PaymentBody id={id} loadReceivable={onLoad} />}
      </div>

      {(data?.payment_status !== 'paid' && data?.document_status != 'completed') && (
        <div className="p-4 flex gap-3 border-t border-base-200 grid grid-cols-2">
          {data?.payment_status === 'unpaid' && (
            <Button variant='success' size="sm" onClick={handleGateway} className='w-full'>
              Payment Gateway
            </Button>
          )}

          <Button variant='info' size="sm" onClick={handlePayment} className={`w-full ${data?.payment_status === 'unpaid' ? '': 'col-span-2'}`}>
            Receive Payment
          </Button>
        </div>
      )}
    </Drawer>
  );
};

export default DetailDrawer;
