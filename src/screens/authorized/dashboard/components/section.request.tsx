/* eslint-disable @typescript-eslint/no-explicit-any */
// dashboard/components/map-panel.tsx
import { Card } from '@/components/ui/card';

import { modaIcon } from '@/components/utils';
import { dateFormat } from '@/utils/common';
import { MdArrowForward } from 'react-icons/md';
import { useDrawerDetail } from '../../details';
import type { RequestDetail } from '../../details/request/detail';

interface SectionProps {
  data: RequestDetail[];
  summary?: any;
}

export default function RequestSection({ data, summary }: SectionProps) {
  return (
    <Card className="h-full w-full !shadow-none border border-base-300 min-h-0 flex flex-1">
      <div className="grid grid-cols-2 text-center border-b border-base-200">
        <div className="stat">
          <div className="stat-title text-sm font-semibold">Active Requests</div>
          <div className="stat-value text-4xl">{summary?.active_request || 0}</div>
        </div>
        <div className="stat">
          <div className="stat-title text-sm font-semibold">Total Requests</div>
          <div className="stat-value text-4xl">{summary?.total_request || 0}</div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4  min-h-0 h-full overflow-x-auto p-4 scrollbar-hide">
        {data && data.length > 0 ? (
          data.map((request: RequestDetail) => <RequestListCard key={request.id} data={request} />)
        ) : (
          // data.slice(0, 4).map((request: RequestDetail) => <RequestListCard key={request.id} data={request} />)
          <div className="text-sm text-base-content/50 p-4">No requests found.</div>
        )}
      </div>
    </Card>
  );
}

interface Props {
  data: RequestDetail;
}

export function RequestListCard({ data }: Props) {
  const { show } = useDrawerDetail();

  return (
    <Card className="p-4 hover:bg-base-200 cursor-pointer transition-colors !shadow-none border border-base-300 w-full">
      <div className="block" onClick={() => show({ id: data?.id, type: 'request' })}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {modaIcon(data.service?.mode)}
            <div className="space-y-1">
              <div className="text-xl font-bold text-primary">{data.code}</div>
              <div className="flex flex-wrap gap-2 text-xs">
                {data.service?.alias_name && <span className="badge badge-ghost border border-base-300 badge-xs">{data.service.alias_name}</span>}
                {data.delivery_type && <span className="badge badge-ghost border border-base-300 badge-xs">{data.delivery_type}</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center h-full self-center">
            <div className="rounded-field bg-warning text-warning-content flex flex-col items-center px-2 py-1">
              <span className="text-sm font-semibold">{data.total_offers ?? 0}</span>
              <span className="text-[10px] font-semibold opacity-80">offers</span>
            </div>
          </div>
        </div>
        <div className="flex items-center text-xs text-base-content/60 font-semibold truncate py-3">
          <span title={data.origin?.alias_name || ''} className="truncate max-w-[150px]">
            {data.origin?.alias_name || '-'}
          </span>
          <MdArrowForward className="mx-2 text-base-content/40" />
          <span title={data.destination?.alias_name || ''} className="truncate max-w-[150px]">
            {data.destination?.alias_name || '-'}
          </span>
        </div>

        <div className="text-xs text-base-content/40 capitalize">Requested At : {dateFormat(data.created_at)}</div>
        <div className="text-xs text-base-content/40 capitalize">Requested By : {data.company?.name}</div>
      </div>
    </Card>
  );
}
