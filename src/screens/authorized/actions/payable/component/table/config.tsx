import { statusBadge } from '@/components/utils';
import config from '@/services/table/const';
import { currencyFormat, dateFormat } from '@/utils/common';

const createTableConfig = ({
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
  url: '/invoice/payable',
  filter,
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    code: {
      alias: 'created_at',
      title: 'Code',
      sortable: true,
      component: (row: { code: string; company: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          <span className="font-semibold">{row?.code || '-'}</span>
        </div>
      ),
    },
    vendor: {
      title: 'Pay To',
      alias: 'vendor.id',
      sortable: true,
      component: (row: { company: { name: string } }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.company?.name || '-'}</div>,
    },
    schedule_date: {
      title: 'Invoice Date',
      sortable: true,
      component: (row: { schedule_date: any }) => <div className="text-sm font-normal tracking-wide capitalize">{dateFormat(row?.schedule_date, 'DD/MM/YYYY')}</div>,
    },
    due_date: {
      title: 'Due Date',
      sortable: true,
      component: (row: { due_date: any }) => <div className="text-sm font-normal tracking-wide capitalize">{dateFormat(row?.due_date, 'DD/MM/YYYY')}</div>,
    },
    total_charges: {
      title: 'Total Charges',
      sortable: false,
      headerClass: 'text-right',
      component: (row: { total_charges: number }) => <div className="text-sm font-normal tracking-wide capitalize text-right">{currencyFormat(row?.total_charges)}</div>,
    },
    reaming_invoice: {
      title: 'Reaming Invoice',
      sortable: false,
      headerClass: 'text-right',
      component: (row: { total_charges: number; total_paid: number }) => (
        <div className="text-sm font-normal tracking-wide capitalize text-right">{currencyFormat(row?.total_charges - row?.total_paid)}</div>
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
  },
});

export default createTableConfig;
