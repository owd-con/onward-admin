import { Button, Drawer } from '@/components';
import { type FC, useEffect, useState } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

import { useRequest } from '@/services/request/hooks';
import type { RequestData } from '../../transactions/request/component/type';
import { RequestDetailBody, RequestDetailHeader } from './detail';
import RequestOffer from './offer';

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const { showRequest, showRequestResult } = useRequest();
  const [data, setData] = useState<RequestData | any>(null);

  const [view, setView] = useState<string>('detail');

  useEffect(() => {
    showRequest(id);
  }, [id]);

  useEffect(() => {
    if (showRequestResult?.isSuccess) {
      setData(showRequestResult?.data?.data);
    }
  }, [showRequestResult]);

  const changeView = (v: string) => {
    setView(v);
  };

  if (!data) return null;

  return (
    <Drawer className="w-xl" open={true} onClose={onClose}>
      <Button variant="default" size="sm" styleType="ghost" onClick={onClose} className="mt-2">
        <LuArrowLeft /> Close
      </Button>
      <div className="flex flex-col h-screen text-xs bg-base">
        <div className="flex-1 py-6 space-y-6 bg-base overflow-y-auto">
          <RequestDetailHeader data={data} />

          <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
            <Button size="xs" variant="primary" className={view === 'detail' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => changeView('detail')}>
              Details
            </Button>
            <Button size="xs" variant="primary" className={view === 'offer' ? 'bg-primary text-primary-content' : ''} styleType="ghost" onClick={() => changeView('offer')}>
              See Offers
            </Button>
          </div>

          {view === 'detail' ? <RequestDetailBody data={data} /> : <RequestOffer id={id} />}
        </div>
      </div>
    </Drawer>
  );
};

export default DetailDrawer;
