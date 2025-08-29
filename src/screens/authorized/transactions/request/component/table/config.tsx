import { FaBiohazard, FaBox, FaExpand, FaRegSnowflake, FaTint } from 'react-icons/fa';
import { MdArrowForward } from 'react-icons/md';

import { Badge, Button, Tooltip } from '@/components';
import { modaIcon, statusBadge } from '@/components/utils';
import config from '@/services/table/const';
import { dateFormat } from '@/utils/common';

import { useDrawerDetail } from '@/screens/authorized/details';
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
  onClick?: (v: unknown) => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: '/order/request',
  filter,
  onRowClick: (v: unknown) => onClick?.(v),
  columns: {
    code: {
      title: '# Code',
      sortable: true,
      component: (row: { id: string; service: { name: string; mode: string; alias_name: string }; code: string }) => {
        const { show } = useDrawerDetail();

        return (
          <div className="flex items-center gap-3 leading-tight cursor-pointer" onClick={() => show({ id: row.id, type: 'request' })}>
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

    details: {
      title: 'Goods',
      sortable: false,
      component: (row: { weight: number; volume: number; type_category: string; category?: Record<string, any>; type_category_detail?: Record<string, any> }) => (
        <div className="flex items-center gap-x-2 text-xs font-normal tracking-wide capitalize">
          <Tooltip label={<div className="p-2">{row?.category?.name_en}</div>} size="sm" className=" text-xs w-50" position="right">
            <Button variant="default" size="xs" shape="circle">
              {row?.category?.hs_code}
            </Button>
          </Tooltip>

          <Tooltip
            label={
              <div className="flex flex-col gap-0.5 text-[11px] p-2">
                <p>{row?.type_category}</p>
                {row?.type_category === 'hazardous' && (
                  <>
                    <div>IMO: {row?.type_category_detail?.imo_class || '-'}</div>
                    <div>UN: {row?.type_category_detail?.un_number?.toString() || '-'}</div>
                  </>
                )}

                {row?.type_category === 'perishable' && (
                  <>
                    <div>Temp: {row?.type_category_detail?.temperature_regime ?? '-'} °C</div>
                    <div>Humidity: {row?.type_category_detail?.humidity ?? '-'} %</div>
                  </>
                )}

                {row?.type_category === 'oversized' && (
                  <>
                    <div>H: {row?.type_category_detail?.dimensions_height ?? '-'} m</div>
                    <div>L: {row?.type_category_detail?.dimensions_length ?? '-'} m</div>
                    <div>W: {row?.type_category_detail?.dimensions_width ?? '-'} m</div>
                  </>
                )}
              </div>
            }
            size="sm"
            className="text-xs w-50"
            position="right"
          >
            <Button variant="default" size="xs" shape="circle" className="">
              {row?.type_category === 'hazardous' && <FaBiohazard className="text-error w-5 h-5" />}
              {row?.type_category === 'perishable' && <FaRegSnowflake className="text-info/50 w-5 h-5" />}
              {row?.type_category === 'oversized' && <FaExpand className="text-accent w-5 h-5" />}
              {row?.type_category === 'liquid' && <FaTint className="text-info w-5 h-5" />}
            </Button>
          </Tooltip>

          <Tooltip
            label={
              <div className="p-2">
                <div>Weight: {row?.weight ?? '-'} Kg</div>
                <div>Volume: {row?.volume ?? '-'} m2</div>
              </div>
            }
            size="sm"
            className="text-xs w-50"
            position="right"
          >
            <Button variant="default" size="xs" shape="circle">
              <FaBox className="text-base w-5 h-5" />
            </Button>
          </Tooltip>

          <div className="flex flex-col gap-0.5 text-base-content/60"></div>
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
          <Badge variant={row?.total_offers == 0 ? 'default' : 'primary'} size="xs">
            {row?.total_offers}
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
      component: (row: { carrier: { name: string; id: string } }) => {
        const { show } = useDrawerDetail();
        return (
          <div className="text-xs font-normal tracking-wide capitalize cursor-pointer" onClick={() => show({ id: row?.carrier?.id, type: 'company' })}>
            <span className="font-semibold">{row?.carrier?.name || '-'}</span>
          </div>
        );
      },
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: RequestData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
