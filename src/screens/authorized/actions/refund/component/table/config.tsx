import config from '@/services/table/const';
import { currencyFormat, dateFormat } from '@/utils/common';
import type { RefundData } from '../type';
import TableActions from './action';
import { useDrawerDetail } from '@/screens/authorized/details';
import { statusBadge } from '@/components/utils';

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
  url: '/payment/refund',
  filter,
  columns: {
    code: {
      alias: 'created_at',
      title: 'Code',
      sortable: true,
      component: (row: { code: string }) => (
        <div className="text-xs font-semibold tracking-wide capitalize">
          {row?.code || '-'}
        </div>
      ),
    },
    orders: {
      title: 'Order',
      alias: 'order.created_at',
      sortable: true,
      component: (row: { orders: any }) => {
        const { show } = useDrawerDetail();

        return (
          <div className="text-xs font-normal tracking-wide capitalize cursor-pointer" onClick={() => show({ id: row?.orders?.id, type: 'order' })}>
            <span className="font-semibold">{row?.orders?.code || '-'}</span>
          </div>
        );
      }
    },
    amount: {
      title: 'Amount',
      sortable: false,
      headerClass: 'text-right',
      component: (row: { amount: number }) => <div className="text-xs font-normal tracking-wide capitalize text-right">{currencyFormat(row?.amount)}</div>,
    },
    bank_name: {
      title: 'Bank',
      sortable: true,
      component: (row: { bank_name: string }) => <div className="text-xs font-normal tracking-wide capitalize">{row?.bank_name}</div>,
    },
    account_number: {
      title: 'Account Number',
      sortable: true,
      component: (row: { account_number: string }) => <div className="text-xs font-normal tracking-wide capitalize">{row?.account_number}</div>,
    },
    account_name: {
      title: 'Account Name',
      sortable: true,
      component: (row: { account_name: string }) => <div className="text-xs font-normal tracking-wide capitalize">{row?.account_name}</div>,
    },
    status: {
      title: 'Status',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { status: string }) => <div className="flex justify-center capitalize">{statusBadge(row?.status)}</div>,
    },

    created_at: {
      title: 'Created At',
      sortable: true,
      component: (row: { created_at: string; created_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.created_by}</span>
          <span>{dateFormat(row?.created_at)}</span>
        </div>
      ),
    },

    paid_at: {
      title: 'Paid At',
      sortable: true,
      component: (row: { paid_at: string; paid_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.paid_by}</span>
          <span>{dateFormat(row?.paid_at)}</span>
        </div>
      ),
    },

    action: {
      width: 50,
      component: (row: RefundData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
