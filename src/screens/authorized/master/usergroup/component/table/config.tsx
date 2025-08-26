import config from "@/services/table/const";
import TableActions from "./action";
import type { UsergroupData } from "../type";
import TablePermission from "./permission";

const createTableConfig = ({
  onReload,
  filter = {},
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/usergroup",
  filter,
  columns: {
    name: {
      title: "Name",
      sortable: true,
      component: (row: { name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.name || '-'}
        </div>
      ),
    },
    description: {
      title: "Description",
      sortable: true,
      component: (row: { description: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.description || '-'}
        </div>
      ),
    },
    permissions: {
      title: "Permissions",
      sortable: true,
      component: (row: UsergroupData) => (
        <TablePermission row={row}  />
      ),
    },
    action: {
      width: 50,
      component: (row: UsergroupData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;