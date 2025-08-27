import config from "@/services/table/const";
import TableActions from "./action";
import type { RefundData } from "../type";
import { currencyFormat, dateFormat } from "@/utils/common";

const getStatusBadge = (status: string) => {
  const normalized = status.toLowerCase();
  switch (normalized) {
    case "pending":
      return "badge-default";
    case "paid":
      return "badge-success";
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
  url: "/payment/refund",
  filter,
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    code: {
      alias: 'created_at',
      title: "Code",
      sortable: true,
      component: (row: { code: string}) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.code || '-'}
        </div>
      ),
    },
    orders: {
      title: "Order",
      alias: 'order.created_at',
      sortable: true,
      component: (row: { orders: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.orders?.code || '-'}
        </div>
      ),
    },
    amount: {
      title: "Amount",
      sortable: false,
      component: (row: { amount: number }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {currencyFormat(row?.amount)}
        </div>
      ),
    },
    account_number: {
      title: "Account Number",
      sortable: true,
      component: (row: { account_number: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.account_number}
        </div>
      ),
    },
    account_name: {
      title: "Account Name",
      sortable: true,
      component: (row: { account_name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.account_name}
        </div>
      ),
    },
    bank_name: {
      title: "Bank Name",
      sortable: true,
      component: (row: { bank_name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.bank_name}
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

    paid_at: {
      title: "Paid At",
      sortable: true,
      component: (row: { paid_at: string, paid_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.paid_by}</span>
          <span>{dateFormat(row?.paid_at)}</span>

        </div>
      ),
    },

    action: {
      noRowClick: true,
      width: 50,
      component: (row: RefundData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;