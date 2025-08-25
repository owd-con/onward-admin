import config from "@/services/table/const";
import { dateFormat } from "@/utils/common";
import TableActions from "./table.action";
import type { ServiceData } from "./type";

const createTableConfig = ({
  onReload,
  filter = {},
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/services/list",
  filter,
  columns: {
    parent_id: {
      title: "Parent",
      sortable: true,
      component: (row: { parent: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.parent?.name || '-'}
        </div>
      ),
    },
    name: {
      alias: "Name",
      title: "Name",
      sortable: true,
      component: (row: { name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.name || '-'}
        </div>
      ),
    },
    level: {
      title: "Level",
      sortable: true,
      component: (row: { level: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.level || "-"}
        </div>
      ),
    },
    mode: {
      title: "Mode",
      sortable: true,
      component: (row: { mode: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.mode || "-"}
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
      component: (row: ServiceData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;