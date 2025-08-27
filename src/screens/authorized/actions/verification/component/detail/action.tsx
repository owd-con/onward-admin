import { Button, useEnigmaUI } from "@/components";
import { FaCheck } from "react-icons/fa";
import type { CarrierData } from "../type";
import VerifyForm from "../form/verify";

interface ActionsProps {
  data?: CarrierData; // Replace 'any' with a more specific type if available
  onRefresh?: () => void;
}

export const Actions = ({ data, onRefresh }: ActionsProps) => {

  const { openModal, closeModal } = useEnigmaUI();

  const handleVerify = () => {
    openModal({
      id: "verify-carrier",
      content: (
        <VerifyForm
          data={data}
          onClose={() => {
            closeModal();
            onRefresh?.();
          }}
        />
      ),
    });
  };

  return (
    <div className="flex flex-nowrap gap-2">
      {!data?.is_verified && (
        <div>
          <Button size="sm" variant="success" shape="circle" onClick={handleVerify}>
            <FaCheck size="xs" className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};