import { useEffect, useState } from "react"
import { Modal } from "@/components";
import { CheckCircle } from "lucide-react";

import { usePermission } from "@/services/permission/hooks";
import type { UsergroupData } from "../type";

interface DetailPermissionProps {
  data?: UsergroupData;
  onClose: () => void;
}

const DetailPermission = ({data, onClose} :DetailPermissionProps) => {
  const { getPermission, getPermissionResult } = usePermission();

  type ModuleValue = { module: any, readonly: boolean, manage: boolean };

  const [modules, setModules] = useState<Array<ModuleValue>>([]);

  useEffect(() => {
    getPermission({});
  }, [])

  useEffect(() => {
    if (!getPermissionResult?.isSuccess || !data) return;

    const u: ModuleValue[] = [];

    getPermissionResult.data.data.forEach((i: any) => {
      let hasManage = false
      let hasReadonly = false
      if (data.permissions?.includes("*")) {
        hasManage = true
        hasReadonly = true
      }else {
        hasManage = i.permissions.some(
          (p: any) => p.action === "manage" && data.permissions?.includes(p.id)
        );
        hasReadonly = i.permissions.some(
          (p: any) => p.action !== "manage" && data.permissions?.includes(p.id)
        );
      }

      const mv: ModuleValue = {
        module: i.module,
        readonly: hasReadonly,
        manage: hasManage,
      };

      if (hasReadonly || hasManage) {
        u.push(mv);
      }
    });

    console.log(u);

    setModules(u);
  }, [getPermissionResult?.isSuccess, data]);


  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      className="lg:!max-w-2xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Hak Akses
        </span>
      </Modal.Header>
      <Modal.Body>
        <table className="table table-pin-rows table-pin-cols min-w-full table-lg">
          <thead>
            <tr>
              <th className="text-left">Module</th>
              <th className="text-center">Readonly</th>
              <th className="text-center">Manage</th>
            </tr>
          </thead>
          <tbody>
            {modules?.map((m: any) => (
              <tr>
                <td className="font-medium text-sm capitalize py-2">{m?.module}</td>
                <td className="justify-items-center py-2">
                  {m?.readonly && (
                    <CheckCircle className="w-4 h-4 text-success" />
                  )}
                </td>
                <td className="justify-items-center py-2">
                  {m?.manage && (
                    <CheckCircle className="w-4 h-4 text-success" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal.Body>
    </Modal.Wrapper>
  )
}

export default DetailPermission;