import { type FC, useEffect, useRef, useState } from 'react';

import { dateFormat } from '@/utils/common';
import { useTracking } from '@/services/tracking/hooks';
import { Avatar, Divider, Steps } from '@/components';
import { useImages } from '@/services/images/hooks';

type Props = {
  id: string;
};

const OrderHistory: FC<Props> = ({ id }) => {
  const { getTracking, getTrackingResult } = useTracking();
  const { getImageByOrder, getImageByOrderResult } = useImages();
  const lastFetchedId = useRef<string | null>(null);

  const [images, setImages] = useState<any>(null);

  useEffect(() => {
    if (id && lastFetchedId.current !== id) {
      getTracking({order_id: id, order_by: '-recorded_at', limit: 2});
      getImageByOrder(id??'');
      lastFetchedId.current = id;
    }
  }, [id]);

  useEffect(() => {
    if (getImageByOrderResult?.isSuccess) {
      setImages(getImageByOrderResult?.data?.data);
    }
  }, [getImageByOrderResult])

  const { isLoading, isError, data } = getTrackingResult;

  return (
    <div className="px-6 space-y-6">
      {isLoading && <div className="text-xs text-base-content/60">Loading history...</div>}

      {!isLoading && !data?.data && <div className="text-info text-xs border border-info bg-info/10 px-4 py-3 rounded">No history yet</div>}

      {!isLoading && !isError && data?.data?.length > 0 && <OrderHistoryList trackings={data.data} images={images} />}
    </div>
  );
};

interface OrderTracking {
  id: string;
  code: string;
  ref_code: string;
  lat: number;
  long: number;
  action: string;
  message: string;
  recorded_at: string;
}

export const OrderHistoryList = ({ trackings, images }: { trackings: OrderTracking[], images: any }) => {
  return (
    <div className="space-y-4">
      <Divider placement="start" className="font-medium">POD Pengiriman</Divider>

      {(images?.length === 0 || images === null) ? (
        <div className="text-info text-xs border border-info bg-info/10 px-4 py-3 rounded">No image yet</div>
      ): (
        <div className='grid grid-cols-6 gap-4'>
          {images?.map((img:any) => (
            <a href={img?.image_url as string} target='_blank'>
              <Avatar src={img?.image_url} size="lg" />
            </a>
          ))}
        </div>
      )}

      <Divider placement="start" className="font-medium">Log</Divider>
      {trackings.map((i, key) => (
        <div key={key} className="flex items-start gap-3 relative">
          {(key !== trackings?.length - 1) && (
            <div className="absolute left-1.5 top-5 w-px h-full bg-gray-300" />
          )}

          {/* Circle */}
          <div
            className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
              key == 0
                ? "border-blue-500 bg-blue-500"
                : "border-gray-400 bg-gray-200"
            }`}
          />

          {/* Content */}
          <div className="flex-1">
            <div className={`flex justify-between items-center ${key === 0 ? 'text-blue-500': ''}`}>
              <span className="text-sm font-semibold ">
                {dateFormat(i?.recorded_at, 'DD/MM/YYYY')}
              </span>
              <span className="text-sm font-semibold">
                {dateFormat(i?.recorded_at, 'HH:mm')}
              </span>
            </div>
            <p className="text-xs">{i?.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderHistory;
