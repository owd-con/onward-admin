import { Button, Dropdown, useEnigmaUI } from "@/components";
import { MdMoreVert } from "react-icons/md";
import FormSection from "../form";
import type { CarrierData } from "../type";
import DeleteForm from "../form/delete";
import VerifyForm from "../form/verify";

interface TableActionsProps {
  row: CarrierData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleOpen = () => {
    openModal({
      id: "edit-carrier",
      content: (
        <FormSection
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  const handleVerify = () => {
    openModal({
      id: "verify-carrier",
      content: (
        <VerifyForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  const handleDelete = () => {
    openModal({
      id: "remove-carrier",
      content: (
        <DeleteForm
          data={row}
          onSuccess={() => {
            reload?.();
            closeModal();
          }}
          onClose={() => {
            closeModal();
          }}
        />
      ),
    });
  };

  return (
    <div>
      <Dropdown
        position="end"
        trigger={
          <Button size="sm" shape="circle" styleType="ghost">
            <MdMoreVert />
          </Button>
        }
      >
        <div className="w-40 !text-xs">
          <Dropdown.Item
            className="text-xs capitalize font-normal"
            onSelect={handleOpen}
          >
            Update
          </Dropdown.Item>
          {!row?.is_verified && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-success"
              onSelect={handleVerify}
            >
              Verifikasi
            </Dropdown.Item>
          )}
          <Dropdown.Item
            className="text-xs capitalize font-normal text-error"
            onSelect={handleDelete}
          >
            Delete
          </Dropdown.Item>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
