import { useNavigate } from "react-router-dom";

import { Button, useEnigmaUI } from "@/components";
import { FaTrash, FaRegEdit, FaCheck } from "react-icons/fa";
import FormSection from "../form";
import type { CarrierData } from "../type";
import DeleteForm from "../form/delete";
import VerifyForm from "../form/verify";

interface ActionsProps {
  data?: CarrierData; // Replace 'any' with a more specific type if available
  onRefresh?: () => void;
}

export const Actions = ({ data, onRefresh }: ActionsProps) => {
  const navigate = useNavigate();

  const { openModal, closeModal } = useEnigmaUI();

  const handleOpen = () => {
    openModal({
      id: "edit-carrier",
      content: (
        <FormSection
          data={data}
          onClose={() => {
            closeModal();
            onRefresh?.();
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
          data={data}
          onClose={() => {
            closeModal();
            onRefresh?.();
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
          data={data}
          onSuccess={() => {
            navigate('/directory/carrier');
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
    <div className="flex flex-nowrap gap-2">
        <div>
            <Button size="sm" onClick={handleOpen}>
                <FaRegEdit className="w-4 h-4" />
                <span>Perbaharui</span>
            </Button>
        </div>
        {!data?.is_verified && (
          <div>
            <Button size="sm" variant="success" shape="circle" onClick={handleVerify}>
                <FaCheck size="xs" className="w-4 h-4" />
            </Button>
          </div>
        )}

        <div>
           <Button size="sm" variant="error" shape="circle" onClick={handleDelete}>
                <FaTrash className="w-4 h-4" />
           </Button>
        </div>
    </div>
  );
};