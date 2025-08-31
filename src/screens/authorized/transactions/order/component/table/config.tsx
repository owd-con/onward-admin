import { modaIcon, statusBadge } from '@/components/utils';
import { useDrawerDetail } from '@/screens/authorized/details';
import config from '@/services/table/const';
import { currencyFormat, dateFormat } from '@/utils/common';
import { MdArrowForward } from 'react-icons/md';
import type { OrderData } from '../type';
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
  url: '/order',
  filter,
  columns: {
    code: {
      title: '# Code',
      sortable: true,
      component: (row: { id: string; service: { name: string; mode: string }; code: string }) => {
        const { show } = useDrawerDetail();

        return (
          <div className="flex items-center gap-3 leading-tight cursor-pointer" onClick={() => show({ id: row.id, type: 'order' })}>
            <div className="flex-shrink-0">{modaIcon(row.service?.mode)}</div>

            <div className="text-xs font-normal tracking-wide capitalize">
              <span className="font-semibold">{row?.code || '-'}</span>
              <span className="block text-xs text-gray-500">
                {(() => {
                  let current:
                    | undefined
                    | {
                        name: string;
                        level?: string;
                        parent?: any;
                      } = row?.service;

                  while (current && current.level !== 'type') {
                    current = current.parent;
                  }

                  return current?.name || '-';
                })()}
              </span>
            </div>
          </div>
        );
      },
    },

    vendor: {
      title: 'Carrier',
      sortable: true,
      component: (row: { vendor: { name: string; partner_id: any } }) => {
        const { show } = useDrawerDetail();

        return (
          <div className="text-xs font-normal tracking-wide capitalize cursor-pointer" onClick={() => show({ id: row?.vendor?.partner_id, type: 'company' })}>
            <span className="font-semibold">{row?.vendor?.name || '-'}</span>
          </div>
        );
      },
    },

    company: {
      title: 'Shipper',
      sortable: true,
      component: (row: { company: { name: string; id: string } }) => {
        const { show } = useDrawerDetail();

        return (
          <div className="text-xs font-normal tracking-wide capitalize cursor-pointer" onClick={() => show({ id: row?.company?.id, type: 'company' })}>
            <span className="font-semibold">{row?.company?.name || '-'}</span>
          </div>
        );
      },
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

    shipping_date: {
      title: 'ETD',
      sortable: false,
      component: (row: { shipping_date: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span>{dateFormat(row?.shipping_date, 'DD/MM/YYYY')}</span>
        </div>
      ),
    },

    eta_date: {
      title: 'ETA',
      sortable: false,
      component: (row: { eta_date: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <span>{dateFormat(row?.eta_date, 'DD/MM/YYYY')}</span>
        </div>
      ),
    },

    document_status: {
      title: 'Status',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { document_status: string }) => <div className="flex justify-center capitalize">{statusBadge(row?.document_status)}</div>,
    },
    price: {
      title: 'Price',
      sortable: false,
      component: (row: { total_charges: number }) => <div className="text-sm font-normal text-right tracking-wide capitalize">{currencyFormat(row?.total_charges)}</div>,
    },
    invoice_status: {
      title: 'Payment',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { invoice_status: string }) => <div className="flex justify-center capitalize">{statusBadge(row?.invoice_status)}</div>,
    },
    payable_status: {
      title: 'Payable',
      sortable: true,
      headerClass: '!text-center ',
      class: '!text-center',
      component: (row: { payable_status: string }) => <div className="flex justify-center capitalize">{statusBadge(row?.payable_status)}</div>,
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: OrderData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
