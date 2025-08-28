import config from '@/services/table/const';
import TableActions from './table.action';
import type { PlacesData } from './type';

const createTableConfig = ({ onReload, filter = {} }: { onReload: () => void; filter?: Record<string, unknown> }) => ({
  ...config,
  url: '/location/area',
  filter,
  columns: {
    code: {
      title: 'Code',
      sortable: false,
      component: (row: { code: string }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.code || '-'}</div>,
    },
    name: {
      title: 'Name',
      sortable: true,
      component: (row: { name: string; alias_name: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.name || '-'}
          <span className="block text-xs text-gray-400">{row?.alias_name?.replace(row?.name + ', ', '') || '-'}</span>
        </div>
      ),
    },
    type: {
      title: 'Type',
      sortable: true,
      component: (row: { type: string }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.type || '-'}</div>,
    },
    subtype: {
      title: 'Subtype',
      sortable: true,
      component: (row: { subtype: string }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.subtype || '-'}</div>,
    },
    latitude: {
      title: 'Latitude',
      sortable: false,
      component: (row: { latitude: number }) => <div className="text-sm font-normal tracking-wide">{row?.latitude !== undefined && row?.latitude !== null ? row.latitude.toFixed(3) : '-'}</div>,
    },
    longitude: {
      title: 'Longitude',
      sortable: false,
      component: (row: { longitude: number }) => <div className="text-sm font-normal tracking-wide">{row?.longitude !== undefined && row?.longitude !== null ? row.longitude.toFixed(3) : '-'}</div>,
    },
    action: {
      width: 50,
      component: (row: PlacesData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
