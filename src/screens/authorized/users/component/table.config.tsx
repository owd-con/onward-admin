import config from "../../../../services/table/const";
import { dateFormat } from "../../../../utils/common";
import TableActions from "./table.action";
import type { UserData } from "./type";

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
    username: {
      title: "User",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: { username: string; email: string }) => (
        <div className="text-xs font-normal tracking-wide normal-case flex flex-col">
          <span>{row?.username || "-"}</span>
          <span className="">{row?.email || "-"}</span>
        </div>
      ),
    },
    name: {
      alias: "first_name",
      title: "Name",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: {
        first_name: string;
        last_name: string;
        phone: string;
      }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span>{row?.first_name + " " + row?.last_name || "-"}</span>
          <span className="">{row?.phone || "-"}</span>
        </div>
      ),
    },

    usergroup: {
      title: "Usergroup",
      headerClass: "!text-xs",
      component: (row: { usergroup: { name: string } }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.usergroup?.name || "-"}
        </div>
      ),
    },
    status: {
      title: "Status",
      sortable: true,
      headerClass: "!text-xs !text-center",
      class: "!text-center",
      component: (row: { status: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {row?.status || "-"}
        </div>
      ),
    },
    created_at: {
      title: "Created At",
      sortable: true,
      headerClass: "!text-xs !text-center",
      class: "!text-center",
      component: (row: { created_at: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {dateFormat(row?.created_at)}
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
