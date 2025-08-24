import config from "@/services/table/const";
import { dateFormat } from "@/utils/common";
import TableActions from "./table.action";
import type { UserData } from "./type";
import { CheckCircle, XCircle } from "lucide-react";

const getStatusBadge = (status: string) => {
  const normalized = status.toLowerCase();
  switch (normalized) {
    case "active":
      return "badge-success";
    case "pending":
      return "badge-warning";
    case "banned":
    case "inactive":
      return "badge-error";
    default:
      return "badge-ghost";
  }
};

const createTableConfig = ({
  onReload,
  filter = {},
}: {
  onReload: () => void;
  onClick: (v: unknown) => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/user",
  filter,
  columns: {
    name: {
      alias: "first_name",
      title: "Name",
      sortable: true,
      component: (row: { first_name: string; last_name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {`${row?.first_name || ""} ${row?.last_name || ""}`.trim() || "-"}
        </div>
      ),
    },
    username: {
      title: "Username",
      sortable: true,
      component: (row: { username: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case">
          {row?.username || "-"}
        </div>
      ),
    },
    email: {
      title: "Email",
      sortable: true,
      component: (row: { email: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case">
          {row?.email || "-"}
        </div>
      ),
    },
    phone: {
      title: "Phone",
      component: (row: { phone?: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case">
          {row?.phone || "-"}
        </div>
      ),
    },
    usergroup: {
      title: "Usergroup",
      component: (row: { usergroup: { name: string } }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.usergroup?.name || "-"}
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
    is_verified: {
      title: "Verified",
      headerClass: "!text-center ",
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
    last_login_at: {
      title: "Last Login",
      sortable: true,
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { last_login_at?: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.last_login_at ? dateFormat(row.last_login_at) : "—"}
        </div>
      ),
    },
    created_at: {
      title: "Registered At",
      sortable: true,
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { created_at?: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.created_at ? dateFormat(row.created_at) : "—"}
        </div>
      ),
    },
    action: {
      width: 50,
      component: (row: UserData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;