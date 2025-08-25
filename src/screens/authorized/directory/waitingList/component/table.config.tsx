import { FaCheck } from "react-icons/fa";

import config from "@/services/table/const";
import { dateFormat } from "@/utils/common";
import TableActions from "./table.action";
import type { WaitingListData } from "./type";
import { CheckCircle, XCircle } from "lucide-react";

const createTableConfig = ({
  onReload,
  filter,
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/subscribe",
  filter,
  columns: {
    company_name: {
      title: "Company Name",
      sortable: true,
      component: (row: { company_name: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case capitalize">
          <span>{row?.company_name || "-"}</span>
        </div>
      ),
    },

    company_type: {
      title: "Company Type",
      sortable: false,
      component: (row: { company_type: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case capitalize">
          <span>{row?.company_type} </span>
        </div>
      ),
    },

    name: {
      title: "Name",
      sortable: true,
      component: (row: { name: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case capitalize">
          <span>{row?.name || "-"}</span>
        </div>
      ),
    },

    email: {
      title: "Email",
      component: (row: { email: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case">
          <span>{row?.email || "-"}</span>
        </div>
      ),
    },

    phone: {
      title: "Phone",
      component: (row: { phone: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case">
          <span>{row?.phone || "-"}</span>
        </div>
      ),
    },

    is_verified: {
      title: "Verified",
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { is_verified: boolean }) => (
        <div className="flex justify-center items-center">
          {row.is_verified ? (
            <CheckCircle className="w-4 h-4 text-success" />
          ) : (
            <XCircle className="w-4 h-4 text-error" />
          )}
        </div>
      ),
    },

    created_at: {
      title: "Created At",
      sortable: true,
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { created_at: string, created_by: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.created_at ? dateFormat(row.created_at) : "—"}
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
