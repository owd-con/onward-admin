import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Divider,
  Input,
  Modal,
  Select,
} from "@/components";
import { useCategories } from "@/services/categories/hooks";
import type { RootState } from "@/services/store";
import CategorySelect from "@/components/select-remote/category";

import type { CategoryData } from "./type";

interface FormSectionProps {
  data?: CategoryData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  type ParentValue = { id: string | number; [key: string]: any };

  const [code, setCode] = useState<string>("");
  const [name_id, setNameID] = useState<string>("");
  const [name_en, setNameEn] = useState<string>("");
  const [level, setLevel] = useState<string>("");
  const [selectedParent, setSelectedParent] = useState<{label: string; value: ParentValue;} | null>(null);

  const { createCategories, createCategoriesResult, updateCategories, updateCategoriesResult } = useCategories();

  const onSubmit = async () => {
    const payload = {
      code,
      name_id,
      name_en,
      level,
      parent_id: selectedParent?.value?.id ?  String(selectedParent?.value?.id): ''
    };

    if (data) {
      updateCategories({ id: data?.id, payload });
    } else {
      createCategories(payload);
    }
  };

  useEffect(() => {
    if (createCategoriesResult?.isSuccess || updateCategoriesResult?.isSuccess) {
      onClose();
    }
  }, [createCategoriesResult, updateCategoriesResult]);

  useEffect(() => {
    if (data) {
      setCode(data?.hs_code ?? "");
      setNameID(data?.name_id ?? "");
      setNameEn(data?.name_en ?? "");
      setLevel(data?.hs_level ?? "");

      if (data?.parent) {
        setSelectedParent({ label: `${data.parent?.hs_code} - ${data?.parent?.name_id}`, value: {id: data.parent?.id} });
      }
    }
  }, [data]);

  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      closeOnOutsideClick={false}
      className="lg:!max-w-3xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:bg-primary before:absolute before:-bottom-2">
          {data ? "Update Categories" : "Create New Categories"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <CategorySelect label="Parent" initValue={selectedParent} placeholder="search name" value={selectedParent} onChange={(v) => setSelectedParent(v)} autoload />

          <Select
            label="Level"
            className="capitalize"
            options={[
              { label: "Choose One", value: "" },
              { label: "Chapter", value: "chapter" },
              { label: "Hading", value: "heading" },
              { label: "Subheading", value: "subheading" },
              { label: "Item", value: "item" },
            ]}
            value={level}
            onChange={(e) => setLevel(e?.target?.value)}
          />

          <Input
            label="Code"
            required
            value={code}
            onChange={(v) => setCode(v?.target?.value)}
            error={FormState?.errors?.code as string | undefined}
          />

          <Input
            label="Name ID"
            required
            value={name_id}
            onChange={(v) => setNameID(v?.target?.value)}
            error={FormState?.errors?.name_id as string | undefined}
          />

          <Input
            label="Name EN"
            required
            value={name_en}
            onChange={(v) => setNameEn(v?.target?.value)}
            error={FormState?.errors?.name_en as string | undefined}
          />
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={createCategoriesResult?.isLoading || updateCategoriesResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
