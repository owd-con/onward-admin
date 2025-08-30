import { useEffect, useRef, useState } from 'react';

import { useEnigmaUI } from '@/components/enigma/index';
import CompanyDetailDrawer from './company';
import OrderDetailDrawer from './order';
import RequestDetailDrawer from './request';
import InvoiceDetailDrawer from './invoice';
import PayableDetailDrawer from './payable';

export type DetailType = 'company' | 'order' | 'request' | 'invoice' | 'payable';
export interface DetailIdentifier {
  id: string;
  type: DetailType;
}

export const useDrawerDetail = () => {
  const { openDrawer, closeDrawer } = useEnigmaUI();

  const [showId, setShowId] = useState('');
  const [type, setType] = useState<DetailType | ''>('');
  const triggeredByShow = useRef(false);

  const show = ({ id, type }: DetailIdentifier) => {
    triggeredByShow.current = true;
    setShowId(id);
    setType(type);
  };

  const handleClose = (type: string) => {
    closeDrawer(type);
    setShowId('');
  };

  useEffect(() => {
    if (triggeredByShow.current && type) {
      triggeredByShow.current = false;

      const drawerContentMap: Record<DetailType, React.ReactElement> = {
        company: <CompanyDetailDrawer id={showId} onClose={() => handleClose('company')} />,
        order: <OrderDetailDrawer id={showId} onClose={() => handleClose('order')} />,
        request: <RequestDetailDrawer id={showId} onClose={() => handleClose('request')} />,
        invoice: <InvoiceDetailDrawer id={showId} onClose={() => handleClose('invoice')} />,
        payable: <PayableDetailDrawer id={showId} onClose={() => handleClose('payable')} />,
      };

      openDrawer({
        id: type,
        content: drawerContentMap[type],
      });
    }
  }, [openDrawer, closeDrawer, showId, type]);

  return {
    show,
  };
};
