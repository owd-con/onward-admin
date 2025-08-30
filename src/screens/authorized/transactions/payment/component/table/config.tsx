import config from '@/services/table/const';
import { currencyFormat, dateFormat } from '@/utils/common';
import type { PaymentData } from '../type';
import TableActions from './action';
import CopyLink from './copylink';
import { useDrawerDetail } from '@/screens/authorized/details';

const getStatusBadge = (status: string) => {
  const normalized = status.toLowerCase();
  switch (normalized) {
    case 'unpaid':
      return 'badge-info';
    case 'active':
      return 'badge-warning';
    case 'settlement':
      return 'badge-success';
    default:
      return 'badge-error';
  }
};

const createTableConfig = ({
  onReload,
  filter = {
    order_by: '-created_at',
  },
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: '/payment',
  filter,
  columns: {
    ref_type: {
      title: 'Ref Type',
      sortable: true,
      component: (row: { ref_type: string }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.ref_type || '-'}</div>,
    },
    ref_code: {
      alias: 'created_at',
      title: 'Code',
      sortable: true,
      component: (row: {ref_id: string; ref_type: string; ref_code: string }) => {
        const { show } = useDrawerDetail();

      return (
        <div className="text-sm font-semibold tracking-wide cursor-pointer capitalize" onClick={() => show({ id: row?.ref_id, type: row?.ref_type === 'request' ? 'request': 'invoice' })}>{row?.ref_code || '-'}</div>
      )
    }

    },
    bank: {
      title: 'Bank',
      sortable: false,
      component: (row: { bank: any }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.bank?.name || '-'}</div>,
    },
    metadata: {
      title: 'VA/LINK',
      sortable: false,
      component: (row: { metadata: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">{row?.metadata?.url ? <CopyLink row={row} /> : <span>{row?.metadata?.va_number || row?.metadata?.biller_code || '-'}</span>}</div>
      ),
    },
    amount: {
      title: 'Nominal',
      sortable: false,
      headerClass: 'text-right',
      component: (row: { amount: number }) => <div className="text-sm text-right font-normal tracking-wide capitalize">{currencyFormat(row?.amount)}</div>,
    },
    status: {
      title: 'Status',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { status: string }) => (
        <div className="flex justify-center">
          <span className={`badge badge-sm ${getStatusBadge(row?.status)}`}>{row?.status || '-'}</span>
        </div>
      ),
    },
    paid_at: {
      title: 'Paid At',
      sortable: true,
      component: (row: { paid_at: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span>{dateFormat(row?.paid_at)}</span>
        </div>
      ),
    },
    created_at: {
      title: 'Created At',
      sortable: true,
      component: (row: { created_at: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span>{dateFormat(row?.created_at)}</span>
        </div>
      ),
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: PaymentData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
