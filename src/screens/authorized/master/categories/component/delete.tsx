import { useEffect } from "react";
import { Button, Divider, Modal } from "@/components";
import { useCategories } from "@/services/categories/hooks";
import type { CategoryData } from "./type";

interface DeleteFormProps {
  data?: CategoryData;
  onClose: () => void;
}

const DeleteForm: React.FC<DeleteFormProps> = ({ data, onClose }) => {
  const { removeCategories, removeCategoriesResult } = useCategories();

  const onSubmit = async () => {
    if (!data?.id) return;
    const payload = {};
    removeCategories({ id: data.id, payload });
  };

  useEffect(() => {
    if (removeCategoriesResult?.isSuccess) {
      onClose();
    }
  }, [removeCategoriesResult]);

  return (
    <Modal.Wrapper open onClose={() => onClose()}>
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Delete Categories
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body>Are you sure ?</Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="error"
          shape="wide"
          onClick={onSubmit}
          isLoading={removeCategoriesResult?.isLoading}
        >
          Confirm
        </Button>
        <Button
          onClick={() => onClose()}
          disabled={removeCategoriesResult?.isLoading}
        >
          Cancel
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default DeleteForm;
