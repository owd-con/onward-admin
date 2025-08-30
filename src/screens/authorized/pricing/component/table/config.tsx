import config from "@/services/table/const";
import TableActions from "./action";
import type { PricingData } from "../type";
import { currencyFormat, dateFormat } from "@/utils/common";
import TableRoute from "./routes";

const createTableConfig = ({
  onReload,
  filter = {
    order_by: '-created_at'
  },
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/pricing/list",
  filter,
  columns: {
    service: {
      title: "Service",
      sortable: true,
      component: (row: { service: any }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.service?.alias_name || '-'}
        </div>
      ),
    },
    origin: {
      title: "Origin",
      sortable: true,
      component: (row: { origin: any }) => (
        <div className="text-xs font-semibold tracking-wide capitalize">
          <span className="truncate max-w-[120px]" title={row?.origin?.alias_name}>
            {row?.origin?.name || '-'}
          </span>
        </div>
      ),
    },
    destination: {
      title: "Destination",
      sortable: true,
      component: (row: { destination: any }) => (
        <div className="text-xs font-semibold tracking-wide capitalize">
          <span className="truncate max-w-[120px]" title={row?.destination?.alias_name}>
            {row?.destination?.name || '-'}
          </span>
        </div>
      ),
    },
    routes: {
      title: "Routes",
      headerClass: '!text-center',
      class: '!text-center',
      component: (row: PricingData) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          <TableRoute row={row}  />
        </div>
      ),
    },
    pricing_schema: {
      title: "Pricing Schema",
      sortable: true,
      component: (row: { pricing_schema: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.pricing_schema?.replace('_', ' ') || "-"}
        </div>
      ),
    },
    unit: {
      title: "Unit",
      sortable: true,
      component: (row: { unit: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.unit?.replace('_', ' ') || "-"}
        </div>
      ),
    },
    price: {
      title: "Price",
      sortable: true,
      component: (row: { price: number }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {currencyFormat(row?.price)}
        </div>
      ),
    },
    min_weight: {
      title: "Min Weight",
      sortable: true,
      component: (row: { min_weight: number }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.min_weight}
        </div>
      ),
    },
    sla: {
      title: "SLA",
      sortable: true,
      component: (row: { sla: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.sla || '-'}
        </div>
      ),
    },
    created_at: {
      title: 'Registered At',
      sortable: false,
      headerClass: '!text-center',
      class: '!text-center',
      component: (row: { created_at: string }) => <div className="text-xs font-normal tracking-wide capitalize flex flex-col">{dateFormat(row?.created_at)}</div>,
    },
    action: {
      width: 50,
      component: (row: PricingData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;