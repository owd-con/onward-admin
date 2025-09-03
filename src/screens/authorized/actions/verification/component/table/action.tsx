import { Button, Dropdown, useEnigmaUI } from "@/components";
import type { CompanyData } from "../type";
import { MdMoreVert } from "react-icons/md";
import RejectForm from "../form/reject";
import AcceptForm from "../form/accept";

interface TableActionsProps {
  row: CompanyData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleAccept = () => {
    openModal({
      id: "accept-carrier",
      content: (
        <AcceptForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  const handleReject = () => {
    openModal({
      id: "reject-carrier",
      content: (
        <RejectForm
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
            className="text-xs capitalize font-normal text-success"
            onSelect={handleAccept}
          >
            Appect
          </Dropdown.Item>

          <Dropdown.Item
            className="text-xs capitalize font-normal text-error"
            onSelect={handleReject}
          >
            Reject
          </Dropdown.Item>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
