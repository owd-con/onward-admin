import config from '@/services/table/const';
import TableActions from './table.action';
import type { CategoryData } from './type';

const createTableConfig = ({ onReload, filter = {} }: { onReload: () => void; filter?: Record<string, unknown> }) => ({
  ...config,
  url: '/services/category',
  filter,
  sorting: 'hs_code',
  columns: {
    hs_level: {
      title: 'HS Level',
      sortable: true,
      component: (row: { hs_level: string }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.hs_level || '-'}</div>,
    },
    hs_code: {
      title: 'HS Code',
      sortable: true,
      component: (row: { hs_code: string }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.hs_code || '-'}</div>,
    },
    name_id: {
      title: 'Name ID / EN',
      sortable: true,
      component: (row: { name_id: string; name_en: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.name_id || '-'}
          <span className="block text-xs text-gray-400">{row.name_en}</span>
        </div>
      ),
    },
    parent_id: {
      title: 'Parent',
      sortable: true,
      component: (row: { parent: any }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.parent?.hs_code || '-'}</div>,
    },
    action: {
      width: 50,
      component: (row: CategoryData) => <TableActions row={row} reload={onReload} />,
    },
  },
});

export default createTableConfig;
