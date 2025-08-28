import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Divider,
  Input,
  Modal,
  Select,
} from "@/components";
import { usePricing } from "@/services/pricing/hooks";
import type { RootState } from "@/services/store";
import type { PricingData } from "../type";
import ServiceSelect from "@/components/select-remote/service";
import CompanySelect from "@/components/select-remote/company";
import { FaRegTimesCircle } from "react-icons/fa";
import AreaSelect from "@/components/select-remote/area";

interface FormSectionProps {
  data?: PricingData;
  onClose: () => void;
}

type SelectedValue = { id: string | number; [key: string]: any };

interface AreaItem {
  selectedArea: SelectedValue | null;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);


  const [selectedCompany, setSelectedCompany] = useState<{
    label: string;
    value: SelectedValue;
  } | null>(null);

  const [selectedService, setSelectedService] = useState<{
    label: string;
    value: SelectedValue;
  } | null>(null);

  const [pricing_schema, setPricingSchema] = useState<string>("");
  const [unit, setUnit] = useState<string>("");
  const [price, setPrice] = useState<number>(0);
  const [min_weight, setMinWeight] = useState<number>(0);
  const [sla, setSla] = useState<string>("");
  const [note, setNote] = useState<string>("");

  const [areas, setAreas] = useState<AreaItem[]>([]);

  const { createPricing, createPricingResult, updatePricing, updatePricingResult } = usePricing();

  const onSubmit = async () => {
    const payload = {
      company_id: '',
      service_id: selectedService?.value?.id ? String(selectedService?.value?.id) : "",
      pricing_schema,
      unit,
      price,
      min_weight,
      sla,
      note
    };

    if (data) {
      updatePricing({ id: data?.id, payload });
    } else {
      payload.company_id = selectedCompany?.value?.id ? String(selectedCompany?.value?.id) : "",

      createPricing(payload);
    }
  };

  useEffect(() => {
    if (createPricingResult?.isSuccess || updatePricingResult?.isSuccess) {
      onClose();
    }
  }, [createPricingResult, updatePricingResult]);

  const handleCompanyChange = (value: { label: string; value: object } | null) => {
    if (
      value &&
      value.value &&
      typeof value.value === "object" &&
      "id" in value.value
    ) {
      setSelectedCompany({
        label: value.label,
        value: value.value as SelectedValue,
      });
    } else {
      setSelectedCompany(null);
    }
  };

  const handleServiceChange = (value: { label: string; value: object } | null) => {
    if (
      value &&
      value.value &&
      typeof value.value === "object" &&
      "id" in value.value
    ) {
      setSelectedService({
        label: value.label,
        value: value.value as SelectedValue,
      });
    } else {
      setSelectedService(null);
    }
  };


  const addAreas = () => {
    setAreas([...areas, { selectedArea: null }]);
  };

  const removeAreas = (index: number) => {
    setAreas(areas.filter((_, i) => i !== index));
  };

  const handleAreaChange = (index: number, value: SelectedValue) => {
    const updatedAreas = [...areas];
    updatedAreas[index].selectedArea = value;
    setAreas(updatedAreas);
  };


  useEffect(() => {
    if (data) {
      setPricingSchema(data?.pricing_schema ?? "");
      setUnit(data?.unit ?? "");
      setPrice(data?.price ?? 0);
      setMinWeight(data?.min_weight ?? 0);
      setSla(data?.sla ?? "");
      setNote(data?.note ?? "");

      if (data?.service) {
        setSelectedService({label: data?.service?.name, value: {id: data?.service?.id}})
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
          {data ? "Update Pricing" : "Create New Pricing"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          {!data && (
            <CompanySelect
              label="Shipper / Carrier"
              initValue={selectedCompany}
              placeholder="search shipper / carrier name"
              required
              value={selectedCompany}
              onChange={handleCompanyChange}
              autoload
              error={FormState?.errors?.company_id as string | undefined}
            />
          )}


          <ServiceSelect
            label="Service"
            initValue={selectedService}
            placeholder="search service name"
            required
            value={selectedService}
            onChange={handleServiceChange}
            autoload
            error={FormState?.errors?.service_id as string | undefined}
          />

          <Select
            label="Pricing Schema"
            required
            className="capitalize"
            options={[
              { label: "Choose One", value: "" },
              { label: "Trip Base", value: "trip_base" },
              { label: "Weight Base", value: "weight_base" },
            ]}
            value={pricing_schema}
            onChange={(e) => setPricingSchema(e?.target?.value)}
            error={FormState?.errors?.pricing_schema as string | undefined}
          />

          {pricing_schema == 'weight_base' && (
            <Select
              label="Unit"
              required
              className="capitalize"
              options={[
                { label: "Choose One", value: "" },
                { label: "Per Trip", value: "per_trip" },
                { label: "Per Kg", value: "per_kg" },
                { label: "Per M3", value: "per_m3" },
              ]}
              value={unit}
              onChange={(e) => setUnit(e?.target?.value)}
              error={FormState?.errors?.unit as string | undefined}
            />
          )}

          <Input
            label="Price"
            type="currency"
            required
            value={price}
            onChange={(v) => setPrice(Number(v?.target?.value))}
            error={FormState?.errors?.price  as string | undefined}
          />

          {pricing_schema === 'weight_base' && (
            <Input
              label="Min Weight"
              type="number"
              value={min_weight}
              onChange={(v) => setMinWeight(Number(v?.target?.value))}
              error={FormState?.errors?.min_weight  as string | undefined}
            />
          )}

          <Input
            label="SLA"
            value={sla}
            onChange={(v) => setSla(v?.target?.value)}
            error={FormState?.errors?.sla  as string | undefined}
          />

          <Input
            label="Note"
            type="textarea"
            value={note}
            onChange={(v) => setNote(v?.target?.value)}
            error={FormState?.errors?.note  as string | undefined}
          />

          <div className="col-span-full">
            <table className="table w-full">
              <thead>
                <th className="text-left">Area</th>
                <th className=""></th>
              </thead>
              <tbody>
                {areas?.map((i: any, k: number) => (
                  <tr>
                    <td>
                      <AreaSelect
                        initValue={i?.selectedArea}
                        placeholder="search area name"
                        required
                        value={i?.selectedArea}
                        onChange={(e) => handleAreaChange(k, e)}
                        autoload
                        error={FormState?.errors?.routes as string | undefined}
                      />
                    </td>
                    <td>
                      <Button size="xs" onClick={() => removeAreas(k)}>
                        <FaRegTimesCircle />
                      </Button>

                    </td>
                  </tr>

                ))}

                <tr>
                  <td colSpan={2} className="text-center" onClick={() => addAreas()}>Add Area</td>
                </tr>

              </tbody>
            </table>

          </div>
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={createPricingResult?.isLoading || updatePricingResult?.isLoading}
        >
          Save
        </Button>
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
