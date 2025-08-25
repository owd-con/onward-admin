import config from "@/services/table/const";
import TableActions from "./table.action";
import type { CategoryData } from "./type";

const createTableConfig = ({
  onReload,
  filter = {},
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/services/category",
  filter,
  columns: {
    parent_id: {
      title: "Parent",
      sortable: true,
      component: (row: { parent: any }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.parent?.hs_code || '-'}
        </div>
      ),
    },
    hs_code: {
      title: "Code",
      sortable: true,
      component: (row: { hs_code: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.hs_code || '-'}
        </div>
      ),
    },
    name_id: {
      title: "Name ID",
      sortable: true,
      component: (row: { name_id: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize flex flex-row">
          {row?.name_id || '-'}
        </div>
      ),
    },
    name_en: {
      title: "Name EN",
      sortable: true,
      component: (row: { name_en: string, hs_code: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize flex flex-row">
          {row?.name_en || '-'}
        </div>
      ),
    },
    hs_level: {
      title: "Level",
      sortable: true,
      component: (row: { hs_level: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.hs_level || "-"}
        </div>
      ),
    },
    action: {
      width: 50,
      component: (row: CategoryData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;