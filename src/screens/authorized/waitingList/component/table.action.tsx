import { Button, useEnigmaUI } from "../../../../components";
import { FaCheck } from "react-icons/fa";
import type { WaitingListData } from "./type";
import VerifyForm from "./verify";

interface TableActionsProps {
  row: WaitingListData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();


  const handleVerify = () => {
    openModal({
      id: "verify-waitingList",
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

  if (row?.is_verified) return null;

  return (
    <div>
      <Button onClick={() => handleVerify()} size="xs" shape="circle" variant="success">
        <FaCheck className="w-4 h-4"/>
      </Button>
    </div>
  );
};

export default TableActions;
