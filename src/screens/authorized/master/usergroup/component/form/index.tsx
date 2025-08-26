import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Checkbox,
  Divider,
  Input,
  Modal,
} from "@/components";
import { useUsergroup } from "@/services/usergroup/hooks";
import { usePermission } from "@/services/permission/hooks";

import type { RootState } from "@/services/store";
import type { UsergroupData } from "../type";

interface FormSectionProps {
  data?: UsergroupData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [permissions, setPermissions] = useState<string[]>([]);

  type ModuleValue = { value: any, permissions: any[] };

  const [modules, setModules] = useState<Array<ModuleValue>>([]);

  const { getPermission, getPermissionResult } = usePermission();
  const { createUsergroup, createUsergroupResult, updateUsergroup, updateUsergroupResult } = useUsergroup();

  const onSubmit = async () => {
    const payload = {
      name,
      description,
      permissions,
    };

    if (data) {
      updateUsergroup({ id: data?.id, payload });
    } else {
      createUsergroup(payload);
    }
  };

  useEffect(() => {
    getPermission({});
  }, []);

  useEffect(() => {
    if (createUsergroupResult?.isSuccess || updateUsergroupResult?.isSuccess) {
      onClose();
    }
  }, [createUsergroupResult, updateUsergroupResult]);

  const handleChecked = (mk: number, pk: number, p: any) => {
     // Copy modules biar immutable
    const newModules = [...modules];
    const permission = { ...newModules[mk].permissions[pk] };

    // Toggle
    permission.isChecked = !permission.isChecked;
    newModules[mk].permissions[pk] = permission;

    // Update list permissionId
    let newPermissions: string[] = [...permissions];
    if (permission.isChecked) {
      // tambahkan kalau belum ada
      if (!newPermissions.includes(p?.id)) {
        newPermissions.push(p?.id);
      }
    } else {
      // filter keluar kalau unchecked
      newPermissions = newPermissions.filter((id) => id !== p?.id);
    }

    setModules(newModules);
    setPermissions(newPermissions);
  }

  useEffect(() => {
    if (!getPermissionResult?.isSuccess) return;

    const fetchedModules = getPermissionResult.data.data.map((i: any) => {
      // Mode create
      if (!data) {
        return {
          ...i,
          permissions: i.permissions.map((p: any) => ({
            ...p,
            isChecked: false,
          })),
        };
      }

      // Mode edit
      return {
        ...i,
        permissions: i.permissions.map((p: any) => ({
          ...p,
          isChecked: data?.permissions?.includes(p.id) ?? false,
        })),
      };
    });

    setModules(fetchedModules);

    // Kalau edit → set form field & permissions awal
    if (data) {
      setName(data.name ?? "");
      setDescription(data.description ?? "");
      setPermissions(data.permissions ?? []);
    }

  }, [getPermissionResult?.isSuccess, data]);

  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      closeOnOutsideClick={false}
      className="lg:!max-w-3xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">
          {data ? "Update Usergroup" : "Create New Usergroup"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <Input
            label="Name"
            required
            value={name}
            onChange={(v) => setName(v?.target?.value)}
            error={FormState?.errors?.name as string | undefined}
          />

          <Input
            type="textarea"
            label="Description"
            required
            value={description}
            size="xs"
            onChange={(v) => setDescription(v?.target?.value)}
            error={FormState?.errors?.description as string | undefined}
          />
        </div>

        <p className="text-xs italic">* Apabila usergroup diberi hak akses semua tidak perlu diisi.</p>
        <table className="table table-pin-rows table-pin-cols min-w-full">
          <thead>
            <tr>
              <th className="text-left md:w-80">Module</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {modules?.map((m: any, i:number) => (
              <tr>
                <td className="font-medium capitalize">{m?.module}</td>

                <td>
                  <div className="grid grid-cols-2 gap-3 p-2 justify-items-center">
                    {m?.permissions?.map((p: any, k:number) => (
                      <Checkbox label={p?.action} checked={p?.isChecked} labelClassName="capitalize" onChange={() => handleChecked(i, k, p)} />
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={createUsergroupResult?.isLoading || updateUsergroupResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
