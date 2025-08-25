import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Divider,
  Input,
  Modal,
  Select,
} from "@/components";
import { useService } from "@/services/service/hooks";
import type { RootState } from "@/services/store";
import ServiceSelect from "@/components/select-remote/service";

import type { ServiceData } from "./type";

interface FormSectionProps {
  data?: ServiceData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  type ParentValue = { id: string | number; [key: string]: any };

  const [name, setName] = useState<string>("");
  const [level, setLevel] = useState<string>("");
  const [mode, setMode] = useState<string>("");
  const [selectedParent, setSelectedParent] = useState<{label: string; value: ParentValue;} | null>(null);


  const { createService, createServiceResult, updateService, updateServiceResult } =
    useService();

  const onSubmit = async () => {
    const payload = {
      name,
      level,
      mode,
      parent_id: selectedParent?.value?.id ?  String(selectedParent?.value?.id): ''
    };

    if (data) {
      updateService({ id: data?.id, payload });
    } else {
      createService(payload);
    }
  };

  useEffect(() => {
    if (createServiceResult?.isSuccess || updateServiceResult?.isSuccess) {
      onClose();
    }
  }, [createServiceResult, updateServiceResult]);

  useEffect(() => {
    if (data) {
      setName(data?.name ?? "");
      setLevel(data?.level ?? "");
      setMode(data?.mode ?? "");
      setSelectedParent({ label: data.parent?.name, value: {id: data.parent?.id} });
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
          {data ? "Update Service" : "Create New Service"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <ServiceSelect label="Parent" initValue={selectedParent} placeholder="search name" value={selectedParent} onChange={(v) => setSelectedParent(v)} autoload />

          <Select
            label="Level"
            className="capitalize"
            options={[
              { label: "Choose One", value: "" },
              { label: "Service", value: "service" },
              { label: "Type", value: "type" },
              { label: "Variant", value: "veriant" },
            ]}
            value={level}
            onChange={(e) => setLevel(e?.target?.value)}
          />

          <Input
            label="Name"
            required
            value={name}
            onChange={(v) => setName(v?.target?.value)}
            error={FormState?.errors?.name as string | undefined}
          />

          <Select
            label="Mode"
            className="capitalize"
            options={[
              { label: "Choose One", value: "" },
              { label: "Air", value: "AIR" },
              { label: "Sea", value: "SEA" },
              { label: "Road", value: "ROAD" },
            ]}
            value={mode}
            onChange={(e) => setMode(e?.target?.value)}
          />
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={createServiceResult?.isLoading || updateServiceResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
