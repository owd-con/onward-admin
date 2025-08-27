import config from "@/services/table/const";
import TableActions from "./action";
import type { ReceivableData } from "../type";
import { currencyFormat, dateFormat } from "@/utils/common";

const getStatusBadge = (status: string) => {
  const normalized = status.toLowerCase();
  switch (normalized) {
    case "new":
      return "badge-default";
    case "unpaid":
      return "badge-default";
    case "published":
      return "badge-warning";
    case "process":
      return "badge-info";
    case "partial_paid":
      return "badge-info";
    case "completed":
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
  url: "/invoice/receivable",
  filter,
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    code: {
      alias: 'created_at',
      title: "Code",
      sortable: true,
      component: (row: { code: string, company: any}) => (
        <div className="text-sm font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.code || '-'}</span>
          <span className="text-xs">{row?.company?.name}</span>
        </div>
      ),
    },
    customer: {
      title: "Customer",
      alias: 'customer.id',
      sortable: true,
      component: (row: { customer: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.customer?.name || '-'}
        </div>
      ),
    },
    schedule_date: {
      title: "Invoice Date",
      alias: 'customer.id',
      sortable: true,
      component: (row: { schedule_date: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {dateFormat(row?.schedule_date, "DD/MM/YYYY")}
        </div>
      ),
    },
    due_date: {
      title: "Due Date",
      alias: 'customer.id',
      sortable: true,
      component: (row: { due_date: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {dateFormat(row?.due_date, "DD/MM/YYYY")}
        </div>
      ),
    },
    total_charges: {
      title: "Total Charges",
      sortable: false,
      component: (row: { total_charges: number }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {currencyFormat(row?.total_charges)}
        </div>
      ),
    },
    reaming_invoice: {
      title: "Reaming Invoice",
      sortable: false,
      component: (row: { total_charges: number, total_paid: number }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {currencyFormat(row?.total_charges - row?.total_paid)}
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
    created_at: {
      title: "Created At",
      sortable: true,
      component: (row: { created_at: string, created_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.created_by}</span>
          <span>{dateFormat(row?.created_at)}</span>

        </div>
      ),
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: ReceivableData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;