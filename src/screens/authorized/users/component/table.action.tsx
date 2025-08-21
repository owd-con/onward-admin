import { Button, Dropdown, useEnigmaUI } from "../../../../components";
import { MdMoreVert } from "react-icons/md";
import FormSection from "./form";
import type { UserData } from "./type";
import DeleteForm from "./delete";

interface TableActionsProps {
  row: UserData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleOpen = () => {
    openModal({
      id: "edit-users",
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

  const handleDelete = () => {
    openModal({
      id: "remove-users",
      content: (
        <DeleteForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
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
