import config from "../../../../services/table/const";
import { dateFormat } from "../../../../utils/common";
import TableActions from "./table.action";
import type { ShipperData } from "./type";
import { FaCheck, FaTimes } from "react-icons/fa";

const createTableConfig = ({
  onReload,
  filter = {
    type: 'shipper'
  },
}: {
  onReload: () => void;
  onClick: (v: unknown) => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/companies",
  filter,
  columns: {
    name: {
      title: "Name",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: { name: string, phone: string }) => (
        <div className="text-xs font-normal tracking-wide normal-case flex flex-col">
          <span className="font-semibold">{row?.name || "-"}</span>
          <span>{row?.phone || "-"}</span>
        </div>
      ),
    },

    industry: {
      title: "Industry",
      sortable: false,
      headerClass: "!text-xs",
      component: (row: { entities: string, industry: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span>{row?.industry} </span>
          <span>{row?.entities ? `Badan Usaha ${row?.entities}`: ''}</span>
        </div>
      ),
    },

    address: {
      title: "Address",
      headerClass: "!text-xs",
      component: (row: { address: string, region: {alias_name: string} }) => (
        <div className="text-xs font-normal tracking-wide normal-case flex flex-col">
          <span>{row?.address || "-"}</span>
          <span>{row?.region?.alias_name || "-"}</span>
        </div>
      ),
    },

    top: {
      title: "TOP",
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { terms_of_payment: number }) => (
        <div className="text-xs font-normal place-items-center tracking-wide capitalize">
          {row?.terms_of_payment ? `${row?.terms_of_payment} Hari`: '-'}
        </div>
      ),
    },

    document: {
      title: "Dokumen",
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { files: any }) => (
        <div className="text-xs font-normal place-items-center tracking-wide capitalize">
          {row?.files?.ktp_sim ? <FaCheck className="text-primary"/> : <FaTimes className="text-error"/>}
        </div>
      ),
    },

    is_verified: {
      title: "Verified",
      sortable: true,
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { is_verified: boolean }) => (
        <div className="text-xs font-normal place-items-center tracking-wide capitalize">
          {row?.is_verified ? <FaCheck className="text-primary"/> : '-'}
        </div>
      ),
    },

    created_at: {
      title: "Created At",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: { created_at: string, created_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.created_by}</span>
          <span>{dateFormat(row?.created_at)}</span>

        </div>
      ),
    },
    action: {
      width: 50,
      component: (row: ShipperData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;
