import config from "../../../../services/table/const";
import { dateFormat } from "../../../../utils/common";
import TableActions from "./table.action";
import type { WaitingListData } from "./type";
import { FaCheck } from "react-icons/fa";

const createTableConfig = ({
  onReload,
  filter,
}: {
  onReload: () => void;
  onClick: (v: unknown) => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/subscribe",
  filter,
  columns: {
    company_name: {
      title: "Company Name",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: { company_name: string }) => (
        <div className="text-xs font-normal tracking-wide normal-case flex flex-col">
          <span>{row?.company_name || "-"}</span>
        </div>
      ),
    },

    company_type: {
      title: "Company Type",
      sortable: false,
      headerClass: "!text-xs",
      component: (row: { company_type: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span>{row?.company_type} </span>
        </div>
      ),
    },

    name: {
      title: "Name",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: { name: string }) => (
        <div className="text-xs font-normal tracking-wide normal-case flex flex-col">
          <span>{row?.name || "-"}</span>
        </div>
      ),
    },

    email: {
      title: "Email",
      headerClass: "!text-xs",
      component: (row: { email: string }) => (
        <div className="text-xs font-normal tracking-wide normal-case flex flex-col">
          <span>{row?.email || "-"}</span>
        </div>
      ),
    },

    phone: {
      title: "Phone",
      headerClass: "!text-xs",
      component: (row: { phone: string }) => (
        <div className="text-xs font-normal tracking-wide normal-case flex flex-col">
          <span>{row?.phone || "-"}</span>
        </div>
      ),
    },

    is_verified: {
      title: "Verified",
      sortable: true,
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { is_verified: boolean }) => (
        <div className="text-xs font-normal place-items-center tracking-wide capitalize">
          {row?.is_verified ? <FaCheck className="text-primary"/> : '-'}
        </div>
      ),
    },

    created_at: {
      title: "Created At",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: { created_at: string, created_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.created_by}</span>
          <span>{dateFormat(row?.created_at)}</span>

        </div>
      ),
    },
    action: {
      width: 50,
      component: (row: WaitingListData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;
