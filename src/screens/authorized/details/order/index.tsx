import { Button, Drawer, useEnigmaUI } from '@/components';
import { type FC, useEffect, useState } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

import { useOrders } from '@/services/orders/hooks';
import type { CarrierData } from '../../directory/carrier/component/type';
import { OrderDetailBody, OrderDetailHeader, StatusTimeline } from './detail';
import InvoiceForm from '../../transactions/order/component/form/invoice';
import RefundForm from '../../transactions/order/component/form/refund';
import PayableForm from '../../transactions/order/component/form/payable';
import OrderHistory from './history';
import { setFallback } from '@/services/utils/slice';
import type { RootState } from '@/services/store';
import { useSelector } from 'react-redux';

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

  const { openModal, closeModal } = useEnigmaUI();

  const { showOrders, showOrdersResult } = useOrders();
  const [data, setData] = useState<CarrierData | any>(null);

  const [view, setView] = useState<string>('detail');

  const changeView = (v: string) => {
    setView(v);
  };

  useEffect(() => {
    showOrders(id);
  }, [id]);

  useEffect(() => {
    if (showOrdersResult?.isSuccess) {
      setData(showOrdersResult?.data?.data);
    }
  }, [showOrdersResult]);

  useEffect(() => {
    if (fallback !== '') {
      showOrders(id);
    }
  }, [fallback])

  const handleRefund = () => {
    openModal({
      id: "refund-order",
      content: (
        <RefundForm
          data={data}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  const handleInvoice = () => {
    openModal({
      id: "invoice-order",
      content: (
        <InvoiceForm
          data={data}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  const handlePayable = () => {
    openModal({
      id: "payable-order",
      content: (
        <PayableForm
          data={data}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  if (!data) return null;

  const isRefund = data?.invoice_status === 'paid';

  const makePayment = data?.invoice_status === 'pending';

  const payVendor = data?.payable_status === 'pending' && data?.document_status === 'delivered'


  return (
    <Drawer className='w-xl flex flex-col' open={true} onClose={onClose} closeOnOutsideClick={false}>
      <div className="flex">
        <Button variant="default" size="sm" styleType="ghost" onClick={onClose} className="mt-2 text-right">
          <LuArrowLeft /> Close
        </Button>
      </div>
      <div className="flex-1 py-4 space-y-4 overflow-y-auto text-xs bg-base">
        <OrderDetailHeader data={data} />

        <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
          <StatusTimeline documentStatus={data?.document_status} />
        </div>


        <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
          <Button size="xs" variant="primary" className={view === 'detail' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => changeView('detail')}>
            Details
          </Button>
          <Button size="xs" variant="primary" className={view === 'offer' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => changeView('offer')}>
              See History
          </Button>
        </div>

        {view === 'detail' ? <OrderDetailBody data={data} /> : <OrderHistory id={id} />}
      </div>

      {((data?.document_status !== 'cancelled' && data?.document_status !== 'disputed') && (isRefund || makePayment || payVendor)) && (
        <div className="p-4 flex gap-3 border-t border-base-200">
          {isRefund && (
            <Button variant='error' size="sm" onClick={handleRefund} className='w-full flex-1'>
              Refund
            </Button>
          )}

          {makePayment && (
            <Button variant='info' size="sm" onClick={handleInvoice} className='w-full flex-1'>
              Create Invoice
            </Button>
          )}

          {payVendor && (
            <Button variant='warning' size="sm" onClick={handlePayable} className='flex-1'>
              Pay Vendor
            </Button>
          )}
        </div>
      )}
    </Drawer>
  );
};

export default DetailDrawer;
