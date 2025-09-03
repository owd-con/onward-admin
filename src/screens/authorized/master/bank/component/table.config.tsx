import config from "@/services/table/const";
import TableActions from "./table.action";
import type { BankData } from "./type";

const createTableConfig = ({
  onReload,
  filter = {},
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/payment/bank",
  filter,
  columns: {
    logo: {
      title: '',
      sortable: false,
      width: 60,
      component: (row: any) => (
        <div className="cursor-pointer w-10 h-10 flex items-center justify-center rounded bg-base-200 text-base-content/70">
          {row.logo ? <img src={row.logo} alt={row.name} className="w-10 h-10 object-contain rounded" /> : <span className="text-sm font-bold">{row.name?.[0] ?? '?'}</span>}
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
    payment_type: {
      title: "Payment Type",
      sortable: true,
      component: (row: { payment_type: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.payment_type?.replace('_', ' ')?.replace('echannel', 'Mandiri Va') || '-'}
        </div>
      ),
    },
    account_number: {
      title: "Account Number",
      sortable: true,
      component: (row: { account_number: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize">
          {row?.account_number || "-"}
        </div>
      ),
    },
    action: {
      width: 50,
      component: (row: BankData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;