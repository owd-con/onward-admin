import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Divider,
  Input,
  Modal,
} from "@/components";
import { useService } from "@/services/service/hooks";
import type { RootState } from "@/services/store";
import SelectDropdown from '@/components/select-dropdown';

import { levelOptions, modaOptions, type ServiceData } from "./type";

interface FormSectionProps {
  data?: ServiceData;
  onClose: () => void;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  const [name, setName] = useState<string>("");
  const [level, setLevel] = useState<string>("");
  const [mode, setMode] = useState<string>("");
  const [selectedParent, setSelectedParent] = useState<any | null>(null);


  const { getService, getServiceResult, createService, createServiceResult, updateService, updateServiceResult } =
    useService();

  const fetchData = (page: number, search?: string) => {
    getService({ page, search });
  };

  const onSubmit = async () => {
    const payload = {
      name,
      level,
      mode,
      parent_id: selectedParent?.id ?? ''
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
      setSelectedParent(data?.parent);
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
          <SelectDropdown<ServiceData>
            label="Parent"
            placeholder="Select Parent"
            value={selectedParent}
            onChange={setSelectedParent}
            onClear={() => setSelectedParent(null)}
            getLabel={(item) => item.name ?? ''}
            fetchData={fetchData}
            hook={getServiceResult}
          />

          <SelectDropdown<{ label: string; value: string; }>
            label="Level"
            placeholder="Select Level"
            value={levelOptions.find((opt) => opt.value === level) ?? null}
            onChange={(opt) => setLevel(opt.value)}
            onClear={() => setLevel('')}
            getLabel={(opt) => opt.label}
            data={levelOptions}
          />

          <Input
            label="Name"
            required
            value={name}
            onChange={(v) => setName(v?.target?.value)}
            error={FormState?.errors?.name as string | undefined}
          />

          <SelectDropdown<{ label: string; value: string; }>
            label="Moda"
            placeholder="Select Moda"
            value={modaOptions.find((opt) => opt.value === mode) ?? null}
            onChange={(opt) => setMode(opt.value)}
            onClear={() => setMode('')}
            getLabel={(opt) => opt.label}
            data={modaOptions}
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
