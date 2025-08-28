import { MdArrowForward } from 'react-icons/md';

import { Badge } from '@/components';
import { modaIcon, statusBadge } from '@/components/utils';
import config from '@/services/table/const';
import { dateFormat } from '@/utils/common';

import type { RequestData } from '../type';
import TableActions from './action';

const createTableConfig = ({
  onReload,
  onClick,
  filter = {
    order_by: '-created_at',
  },
}: {
  onReload: () => void;
  onClick: (v: unknown) => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: '/order/request',
  filter,
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    code: {
      title: '# Code',
      sortable: true,
      component: (row: { service: { name: string; mode: string }; code: string }) => (
        <div className="flex items-center gap-3 leading-tight">
          <div className="flex-shrink-0">{modaIcon(row.service?.mode)}</div>

          <div className="text-xs font-normal tracking-wide capitalize">
            <span className="font-semibold">{row?.code || '-'}</span>
            <span className="block text-xs text-gray-500">{row?.service?.name || '-'}</span>
          </div>
        </div>
      ),
    },

    company: {
      title: 'Shipper',
      sortable: true,
      component: (row: { company: { name: string } }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span className="font-semibold">{row?.company?.name || '-'}</span>
        </div>
      ),
    },

    route: {
      title: 'Route',
      sortable: false,
      component: (row: { origin: any; destination: any; delivery_type: string }) => (
        <div className="flex flex-col text-xs font-normal tracking-wide capitalize">
          <div className="flex items-center gap-1 font-semibold">
            <span className="truncate max-w-[120px]" title={row?.origin?.alias_name}>
              {row?.origin?.name || '-'}
            </span>
            <MdArrowForward className="mx-1 text-base-content/50" />
            <span className="truncate max-w-[120px]" title={row?.destination?.alias_name}>
              {row?.destination?.name || '-'}
            </span>
          </div>
          <span className="text-base-content/60">{row?.delivery_type || '-'}</span>
        </div>
      ),
    },

    details: {
      title: 'Cargo',
      sortable: false,
      component: (row: { weight: number; volume: number; type_category: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span className="font-semibold">{row?.type_category || '-'}</span>
          <div className="text-base-content/60">
            {row?.weight ? `${row.weight} Kg` : '-'} · {row?.volume ? `${row.volume} m³` : '-'}
          </div>
        </div>
      ),
    },

    shipping_date: {
      title: 'Ship Date',
      sortable: false,
      component: (row: { shipping_date: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span>{dateFormat(row?.shipping_date, 'DD/MM/YYYY')}</span>
        </div>
      ),
    },
    created_at: {
      title: 'Created At',
      sortable: false,
      component: (row: { created_at: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span>{dateFormat(row?.created_at)}</span>
        </div>
      ),
    },
    total_offers: {
      title: 'Offers',
      sortable: false,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { total_offers: number }) => (
        <div className="flex justify-center">
          <Badge variant={row?.total_offers == 0 ? 'default' : 'primary'} size="sm">
            {row?.total_offers ? `${row?.total_offers} Offers` : 'No Offer'}
          </Badge>
        </div>
      ),
    },
    status: {
      title: 'Status',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { status: string }) => <div className="flex justify-center capitalize">{statusBadge(row?.status)}</div>,
    },
    carrier: {
      title: 'Winner',
      sortable: true,
      component: (row: { carrier: { name: string } }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span className="font-semibold">{row?.carrier?.name || '-'}</span>
        </div>
      ),
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: RequestData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
