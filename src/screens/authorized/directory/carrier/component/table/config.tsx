import clsx from 'clsx';

import config from '@/services/table/const';
import { dateFormat } from '@/utils/common';

import type { CarrierData } from '../type';
import TableActions from './action';

const createTableConfig = ({
  onReload,
  onClick,
  filter = {
    type: 'carrier',
    order_by: '-created_at',
  },
}: {
  onReload: () => void;
  onClick: (v: unknown) => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: '/companies',
  filter,
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    logo: {
      title: '',
      sortable: false,
      width: 60,
      component: (row: any) => (
        <div className="cursor-pointer w-10 h-10 flex items-center justify-center rounded bg-base-200 text-base-content/70">
          {row.logo ? <img src={row.logo} alt={row.name} className="w-10 h-10 object-contain rounded" /> : <span className="text-sm font-bold">{row.name?.[0] ?? '?'}</span>}
        </div>
      ),
    },

    name: {
      title: 'Name / Brand',
      sortable: true,
      component: (row: any) => (
        <div className="cursor-pointer text-sm font-semibold">
          {row.name || '-'}
          {row.brand && <div className="text-xs text-base-content/60 font-normal truncate">{row.brand}</div>}
        </div>
      ),
    },

    owner: {
      title: 'Owner',
      sortable: false,
      component: (row: any) => (
        <div className="cursor-pointer text-sm font-normal">
          {row.owner_user?.display_name || '-'}
          <div className="text-xs text-base-content/60 truncate">{row.owner_user?.email || ''}</div>
        </div>
      ),
    },

    contact: {
      title: 'Phone',
      sortable: false,
      component: (row: any) => <div className="cursor-pointer text-sm">{row.phone || '-'}</div>,
    },

    entities: {
      title: 'Entity',
      sortable: true,
      component: (row: any) => <div className="cursor-pointer text-sm">{row.entities || '-'}</div>,
    },

    industry: {
      title: 'Industry',
      sortable: true,
      component: (row: any) => <div className="cursor-pointer text-sm">{row.industry || '-'}</div>,
    },

    region: {
      title: 'Area',
      sortable: false,
      component: (row: any) => (
        <div className="cursor-pointer text-sm font-normal truncate max-w-[200px]" title={row.region?.alias_name || '-'}>
          {row.region ? `${row.region.administrative_area?.regency ?? ''}${row.region.administrative_area?.province ? ', ' + row.region.administrative_area.province : ''}` : '-'}
        </div>
      ),
    },

    terms_of_payment: {
      title: 'TOP',
      sortable: true,
      component: (row: any) => <div className="cursor-pointer text-sm">{row.terms_of_payment ? `${row.terms_of_payment} days` : '-'}</div>,
    },

    verified: {
      title: 'Verified',
      sortable: true,
      component: (row: any) => <span className={clsx('badge badge-sm', row.is_verified ? 'badge-success' : 'badge-ghost')}>{row.is_verified ? 'Verified' : 'Unverified'}</span>,
    },

    created_at: {
      title: 'Registered At',
      sortable: false,
      headerClass: '!text-center',
      class: '!text-center',
      component: (row: { created_at: string; created_by: string }) => <div className="text-xs font-normal tracking-wide capitalize flex flex-col">{dateFormat(row?.created_at)}</div>,
    },

    action: {
      width: 50,
      noRowClick: true,
      component: (row: CarrierData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
