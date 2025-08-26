import config from "@/services/table/const";
import TableActions from "./action";
import type { OrderData } from "../type";
import { currencyFormat, dateFormat } from "@/utils/common";

const getStatusBadge = (status: string) => {
  const normalized = status.toLowerCase();
  switch (normalized) {
    case "new":
      return "badge-default";
    case "pending":
      return "badge-default";
    case "on_pickup":
      return "badge-warning";
    case "unpaid":
      return "badge-warning";
    case "on_delivery":
      return "badge-info";
    case "partial_paid":
      return "badge-info";
    case "delivered":
      return "badge-success";
    case "paid":
      return "badge-success";
    default:
      return "badge-error";
  }
};


const createTableConfig = ({
  onReload,
  onClick,
  filter = {
    order_by: '-created_at'
  },
}: {
  onReload: () => void;
  onClick: (v: unknown) => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/order",
  filter,
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    code: {
      alias: 'created_at',
      title: "Code",
      sortable: true,
      component: (row: { code: string, schedule_at: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.code || '-'}</span>
          <span className="text-xs">{dateFormat(row?.schedule_at, 'DD/MM/YYYY')}</span>
        </div>
      ),
    },
    service: {
      title: "Service",
      sortable: true,
      component: (row: { service: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.service?.alias_name || '-'}
        </div>
      ),
    },
    origin: {
      title: "Origin",
      sortable: false,
      component: (row: { origin: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.origin?.alias_name || "-"}
        </div>
      ),
    },
    destintion: {
      title: "Destination",
      sortable: false,
      component: (row: { destination: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.destination?.alias_name || "-"}
        </div>
      ),
    },
    price: {
      title: "Price",
      sortable: false,
      component: (row: { total_charges: number }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {currencyFormat(row?.total_charges)}
        </div>
      ),
    },
    document_status: {
      title: "Status",
      sortable: true,
      headerClass: "!text-center ",
      class: "!text-center",
      component: (row: { document_status: string }) => (
        <div className="flex justify-center">
          <span className={`badge badge-sm ${getStatusBadge(row?.document_status)}`}>
            {row?.document_status || "-"}
          </span>
        </div>
      ),
    },
    payment_status: {
      title: "Payment",
      sortable: true,
      headerClass: "!text-center ",
      class: "!text-center",
      component: (row: { payment_status: string }) => (
        <div className="flex justify-center">
          <span className={`badge badge-sm ${getStatusBadge(row?.payment_status)}`}>
            {row?.payment_status || "-"}
          </span>
        </div>
      ),
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: OrderData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;