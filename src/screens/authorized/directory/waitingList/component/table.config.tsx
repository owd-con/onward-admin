import config from '@/services/table/const';
import { dateFormat } from '@/utils/common';

const createTableConfig = ({ onReload, filter }: { onReload: () => void; filter?: Record<string, unknown> }) => ({
  ...config,
  url: '/subscribe',
  filter,
  columns: {
    company_name: {
      title: 'Company Name',
      sortable: true,
      component: (row: { company_name: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case capitalize">
          <span>{row?.company_name || '-'}</span>
        </div>
      ),
    },

    company_type: {
      title: 'Company Type',
      sortable: false,
      component: (row: { company_type: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case capitalize">
          <span>{row?.company_type} </span>
        </div>
      ),
    },

    name: {
      title: 'Name',
      sortable: true,
      component: (row: { name: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case capitalize">
          <span>{row?.name || '-'}</span>
        </div>
      ),
    },

    email: {
      title: 'Email',
      component: (row: { email: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case">
          <span>{row?.email || '-'}</span>
        </div>
      ),
    },

    phone: {
      title: 'Phone',
      component: (row: { phone: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case">
          <span>{row?.phone || '-'}</span>
        </div>
      ),
    },

    created_at: {
      title: 'Submitted At',
      sortable: false,
      headerClass: '!text-center',
      class: '!text-center',
      component: (row: { created_at: string; created_by: string }) => <div className="text-sm font-normal tracking-wide capitalize">{row?.created_at ? dateFormat(row.created_at) : '—'}</div>,
    },
  },
});

export default createTableConfig;
