import config from "@/services/table/const";
import { dateFormat } from "@/utils/common";
import { CheckCircle, XCircle } from "lucide-react";

import TableActions from "./action";
import type { ShipperData } from "../type";

const createTableConfig = ({
  onReload,
  onClick,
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
  onRowClick: (v: unknown) => onClick(v),
  columns: {
    name: {
      title: "Name",
      sortable: true,
      headerClass: "!text-xs",
      component: (row: { name: string, phone: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case flex flex-col">
          <span className="font-semibold capitalize">{row?.name || "-"}</span>
          <span className="text-xs">{row?.phone || "-"}</span>
        </div>
      ),
    },

    brand: {
      title: "Brand",
      sortable: true,
      component: (row: { brand: string }) => (
        <div className="text-sm font-normal tracking-wide normal-case capitalize">
          {row?.brand || "-"}
        </div>
      ),
    },

    industry: {
      title: "Industry",
      sortable: false,
      headerClass: "!text-xs",
      component: (row: { entities: string, industry: string }) => (
        <div className="text-sm font-normal tracking-wide capitalize flex flex-col">
          <span className="capitalize">{row?.industry} </span>
          <span className="text-xs">{row?.entities ? `Badan Usaha ${row?.entities}`: ''}</span>
        </div>
      ),
    },

    address: {
      title: "Address",
      headerClass: "!text-xs",
      component: (row: { address: string, region: {alias_name: string} }) => (
        <div className="text-sm font-normal tracking-wide normal-case flex flex-col">
          <span className="font-semibold">{row?.address || "-"}</span>
          <span className="text-xs">{row?.region?.alias_name || "-"}</span>
        </div>
      ),
    },

    top: {
      title: "TOP",
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { terms_of_payment: number }) => (
        <div className="text-sm font-normal place-items-center tracking-wide capitalize">
          {row?.terms_of_payment ? `${row?.terms_of_payment} Hari`: '-'}
        </div>
      ),
    },

    document: {
      title: "Dokumen",
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { files: any }) => (
        <div className="flex justify-center items-center">
          {row?.files?.ktp_sim ? <CheckCircle className="w-4 h-4 text-success"/> : <XCircle className="w-4 h-4 text-error"/>}
        </div>
      ),
    },

    is_verified: {
      title: "Verified",
      sortable: true,
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { is_verified: boolean }) => (
        <div className="flex justify-center items-center">
          {row.is_verified ? (
            <CheckCircle className="w-4 h-4 text-success" />
          ) : (
            <XCircle className="w-4 h-4 text-error" />
          )}
        </div>
      ),
    },

    created_at: {
      title: "Created At",
      sortable: true,
      headerClass: "!text-center",
      class: "!text-center",
      component: (row: { created_at: string, created_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.created_by}</span>
          <span>{dateFormat(row?.created_at)}</span>

        </div>
      ),
    },
    action: {
      noRowClick: true,
      width: 50,
      component: (row: ShipperData) => (
        <TableActions row={row} reload={onReload} />
      ),
    },
  },
});

export default createTableConfig;
