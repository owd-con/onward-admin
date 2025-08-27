import config from "@/services/table/const";
import TableActions from "./action";
import type { RequestData } from "../type";
import { dateFormat } from "@/utils/common";

const getStatusBadge = (status: string) => {
  const normalized = status.toLowerCase();
  switch (normalized) {
    case "submitted":
      return "badge-info";
    case "offered":
      return "badge-warning";
    case "accepted":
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
  url: "/order/request",
  filter,
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    code: {
      alias: 'created_at',
      title: "Code",
      sortable: true,
      component: (row: { code: string, company: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.code || '-'}</span>
          <span className="text-xs">{row?.company?.name}</span>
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
    category: {
      title: "Category",
      sortable: true,
      component: (row: { category: any, type_category: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-medium">{row?.category?.name_id || "-"}</span>
          <span>{row?.type_category}</span>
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

    weight: {
      title: "Weight",
      sortable: true,
      component: (row: { weight: number, volume: number }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.weight || "-"} Kg {row?.volume ? `/ Volum ${row?.volume} cm³`: ''}
        </div>
      ),
    },
    schedule_at: {
      title: "Schedule At",
      sortable: true,
      component: (row: { shipping_date: any }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {dateFormat(row?.shipping_date, 'DD/MM/YYYY')}
        </div>
      ),
    },
    total_offers: {
      title: "Offers",
      sortable: true,
      headerClass: "!text-center ",
      class: "!text-center",
      component: (row: { total_offers: number }) => (
        <div className="flex justify-center">
          <span className={`badge badge-sm ${row?.total_offers == 0 ? 'badge-accent': 'badge-success'}`}>
            {row?.total_offers ? `${row?.total_offers} Offers` : "No Offers"}
          </span>
        </div>
      ),
    },
    status: {
      title: "Status",
      sortable: true,
      headerClass: "!text-center ",
      class: "!text-center",
      component: (row: { status: string }) => (
        <div className="flex justify-center">
          <span className={`badge badge-sm ${getStatusBadge(row?.status)}`}>
            {row?.status || "-"}
          </span>
        </div>
      ),
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: RequestData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;