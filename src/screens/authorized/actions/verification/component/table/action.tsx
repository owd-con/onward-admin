import { Button, useEnigmaUI } from "@/components";
import type { CompanyData } from "../type";
import VerifyForm from "../form/verify";
import { FaCheck } from "react-icons/fa";

interface TableActionsProps {
  row: CompanyData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();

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

  return (
    <div>
      <Button onClick={() => handleVerify()} size="xs" shape="circle" variant="success">
        <FaCheck className="w-4 h-4"/>
      </Button>
    </div>
  );
};

export default TableActions;
