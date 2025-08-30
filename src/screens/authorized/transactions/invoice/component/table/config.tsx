import { statusBadge } from '@/components/utils';
import { useDrawerDetail } from '@/screens/authorized/details';

import config from '@/services/table/const';
import { currencyFormat, dateFormat } from '@/utils/common';
import type { ReceivableData } from '../type';
import TableActions from './action';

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
  url: '/invoice/receivable',
  filter,
  columns: {
    code: {
      alias: 'created_at',
      title: 'Code',
      sortable: true,
      component: (row: { id: string; code: string; }) => {
        const { show } = useDrawerDetail();

        return (
          <div className="text-xs font-normal tracking-wide capitalize cursor-pointer" onClick={() => show({ id: row?.id, type: 'invoice' })}>
            <span className="font-semibold">{row?.code || '-'}</span>
          </div>
        );
      }
    },
    customer: {
      title: 'Billed To',
      alias: 'company.id',
      sortable: true,
      component: (row: { company: { id: string, name: string } }) => {
        const { show } = useDrawerDetail();

        return (
          <div className="text-xs font-normal tracking-wide capitalize cursor-pointer" onClick={() => show({ id: row?.company?.id, type: 'company' })}>
            <span className="font-semibold">{row?.company?.name || '-'}</span>
          </div>
        );
      }
    },
    order: {
      alias: 'orders.code',
      title: 'Order',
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
    schedule_date: {
      title: 'Invoice Date',
      sortable: true,
      component: (row: { schedule_date: any }) => <div className="text-xs font-normal tracking-wide capitalize">{dateFormat(row?.schedule_date, 'DD/MM/YYYY')}</div>,
    },
    due_date: {
      title: 'Due Date',
      sortable: true,
      component: (row: { due_date: any }) => <div className="text-xs font-normal tracking-wide capitalize">{dateFormat(row?.due_date, 'DD/MM/YYYY')}</div>,
    },
    total_charges: {
      title: 'Total Charges',
      sortable: false,
      headerClass: 'text-right',
      component: (row: { total_charges: number }) => <div className="text-xs text-right font-normal tracking-wide capitalize">{currencyFormat(row?.total_charges)}</div>,
    },
    reaming_invoice: {
      title: 'Remaining Amount',
      sortable: false,
      headerClass: 'text-right',
      component: (row: { total_charges: number; total_paid: number }) => (
        <div className="text-xs text-right font-normal tracking-wide capitalize">{currencyFormat(row?.total_charges - row?.total_paid)}</div>
      ),
    },
    document_status: {
      title: 'Status',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { document_status: string }) => <div className="flex justify-center capitalize">{statusBadge(row?.document_status)}</div>,
    },
    payment_status: {
      title: 'Payment',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { payment_status: string }) => <div className="flex justify-center capitalize">{statusBadge(row?.payment_status)}</div>,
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
    action: {
      width: 50,
      component: (row: ReceivableData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
