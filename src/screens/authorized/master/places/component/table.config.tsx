import config from "@/services/table/const";
import TableActions from "./table.action";
import type { PlacesData } from "./type";

const createTableConfig = ({
  onReload,
  filter = {},
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/location/area",
  filter,
  columns: {
    parent_id: {
      title: "Parent",
      sortable: true,
      component: (row: { alias_name: string, name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.alias_name?.replace(row?.name+', ', '') || '-'}
        </div>
      ),
    },
    code: {
      title: "Code",
      sortable: true,
      component: (row: { code: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.code || '-'}
        </div>
      ),
    },
    name: {
      title: "Name",
      sortable: true,
      component: (row: { name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.name || '-'}
        </div>
      ),
    },
    type: {
      title: "Type",
      sortable: true,
      component: (row: { type: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.type || '-'}
        </div>
      ),
    },
    subtype: {
      title: "Subtype",
      sortable: true,
      component: (row: { subtype: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.subtype || '-'}
        </div>
      ),
    },
    latitude: {
      title: "Laittude",
      sortable: true,
      component: (row: { latitude: number }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.latitude || "-"}
        </div>
      ),
    },
    longitude: {
      title: "Longitude",
      sortable: true,
      component: (row: { longitude: number }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.longitude || "-"}
        </div>
      ),
    },
    action: {
      width: 50,
      component: (row: PlacesData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;