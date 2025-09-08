import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import {
  Button,
  Divider,
  Input,
  Modal,
} from "@/components";
import { FaPlusCircle, FaRegTimesCircle } from "react-icons/fa";

import { useCompanies } from "@/services/companies/hooks";
import { usePricing } from "@/services/pricing/hooks";
import { useService } from "@/services/service/hooks";

import type { RootState } from "@/services/store";
import { pricingSchemaOptions, unitOptions, type PricingData } from "../type";
import SelectDropdown from '@/components/select-dropdown';
import AreaSelect from "@/components/select-remote/area";

interface FormSectionProps {
  data?: PricingData;
  onClose: () => void;
}

type SelectedValue = { id: string | number; [key: string]: any };

interface AreaItem {
  area_id?: string | number,
  selectedArea: {label: string; value: SelectedValue;} | null | null;
}

const FormSection = ({ data, onClose }: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);

  // untuk validasi showin selectdropdown atau tidak
  const [variantData, setVD] = useState<any[]>([]);


  const [pricing_schema, setPricingSchema] = useState<string>("");
  const [unit, setUnit] = useState<string>("");
  const [price, setPrice] = useState<number>(0);
  const [min_weight, setMinWeight] = useState<number>(0);
  const [sla, setSla] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [selectedCompany, setSelectedCompany] = useState<any | null>(null);
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [selectedParent, setSelectedParent] = useState<any | null>(null);

  const [routes, setRoutes] = useState<AreaItem[]>([]);

  const { showPricing, showPricingResult, createPricing, createPricingResult, updatePricing, updatePricingResult } = usePricing();
  const { getCompanies, getCompaniesResult} = useCompanies();
  const { getService: getServiceType, getServiceResult: getServiceTypeResult} = useService();
  const { getService: getServiceVariant, getServiceResult: getServiceVariantResult} = useService();

  const onSubmit = async () => {
    const payload = {
      company_id: '',
      service_id: variantData?.length > 0 ? selectedParent?.id : selectedService?.id,
      pricing_schema,
      unit,
      price,
      min_weight,
      sla,
      note,
      routes
    };

    if (data) {
      updatePricing({ id: data?.id, payload });
    } else {
      payload.company_id = selectedCompany?.id ?? ''

      createPricing(payload);
    }
  };

  useEffect(() => {
    if (createPricingResult?.isSuccess || updatePricingResult?.isSuccess) {
      onClose();
    }
  }, [createPricingResult, updatePricingResult]);

  const addRoutes = () => {
    setRoutes([...routes, { selectedArea: null, area_id: '' }]);
  };

  const removeRoutes = (index: number) => {
    setRoutes(routes.filter((_, i) => i !== index));
  };

  const handleAreaChange = (key: number, v: { label: string; value: object } | null) => {
    const updatedRoutes = [...routes];

    if (
      v && v.value && typeof v.value === "object" && "id" in v.value
    ) {
      updatedRoutes[key].area_id = String(v.value.id);

      updatedRoutes[key].selectedArea = {
        label: v.label,
        value: v.value as SelectedValue
      };
    }else{
      updatedRoutes[key].area_id = '';
      updatedRoutes[key].selectedArea = null;
    }

    setRoutes(updatedRoutes);
  };

  useEffect(() => {
    if (showPricingResult?.isSuccess) {
      const sp = showPricingResult?.data?.data

      setPricingSchema(sp?.pricing_schema ?? "");
      setUnit(sp?.unit ?? "");
      setPrice(sp?.price ?? 0);
      setMinWeight(sp?.min_weight ?? 0);
      setSla(sp?.sla ?? "");
      setNote(sp?.note ?? "");

      if (sp?.service?.type === 'variant') {
        setSelectedService(sp?.service.parent);
        setSelectedParent(sp?.service);
      } else {
        setSelectedService(sp?.service);
      }

      const mappedRoutes: AreaItem[] = sp.routes.map((r: any) => ({
        area_id: r?.area?.id,
        selectedArea: {
          label: r?.area?.type !== 'region' && r?.area?.type !== 'place' ? r?.area?.name :  r?.area?.alias_name,
          value: { id: r?.area?.id },
        },
      }));

      setRoutes(mappedRoutes);

    }
  }, [showPricingResult]);


  useEffect(() => {
    if (data) {
      showPricing(data?.id);
    }
  }, [data]);

  const fetchServiceType = (page: number, search?: string) => {
    getServiceType({ page, search, level: 'type' })
  }

  const fetchServiceVariant = (page: number, search?: string) => {
    getServiceVariant({ page, search, level: 'variant', parent_id: selectedService?.id })
  }

  useEffect(() => {
    fetchServiceVariant(1)
  }, [selectedService])

  useEffect(() => {
    if (getServiceVariantResult?.isSuccess) {
      setVD(getServiceVariantResult?.data?.data);

      if (!data) {
        setSelectedParent(null);
      }
    }
  }, [getServiceVariantResult, data])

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
            <SelectDropdown<any>
              label="Shipper / Carrier"
              placeholder="Select Shipper / Carrier"
              value={selectedCompany}
              onChange={setSelectedCompany}
              onClear={() => setSelectedCompany(null)}
              getLabel={(item) => item.name ?? ''}
              fetchData={(page: number, search?: string) => getCompanies({ page, search })}
              hook={getCompaniesResult}
              error={FormState?.errors?.company_id as string | undefined}
              required
            />
          )}

          <SelectDropdown<any>
            label="Tipe Service"
            placeholder="Select Service"
            value={selectedService}
            onChange={setSelectedService}
            onClear={() => setSelectedService(null)}
            getLabel={(item) => item.name ?? ''}
            renderItem={(item) => (
              <div className="flex place-items-center place-content-between">
                {item.name}
                <span className="text-base-content/50 capitalize">{item?.mode?.replace('_', ' ')}</span>
              </div>
            )}
            fetchData={fetchServiceType}
            hook={getServiceTypeResult}
            error={FormState?.errors?.service_id as string | undefined}
            required
          />

          {variantData?.length > 0 && (
            <SelectDropdown<any>
              label={selectedService?.name === 'Full Truck Load' ? 'Truck Type': 'Conatiner Type'}
              placeholder={`Select ${selectedService?.name === 'Full Truck Load' ? 'Truck Type': 'Conatiner Type'}`}
              value={selectedParent}
              onChange={setSelectedParent}
              onClear={() => setSelectedParent(null)}
              getLabel={(item) => item.name ?? ''}
              renderItem={(item) => (
                <div className="flex place-items-center place-content-between">
                  {item.name}
                  <span className="text-base-content/50 capitalize">{item?.parent?.name}</span>
                </div>
              )}
              fetchData={fetchServiceVariant}
              hook={getServiceVariantResult}
              error={FormState?.errors?.service_id as string | undefined}
              required
            />
          )}

          <SelectDropdown<{ label: string; value: string }>
            label="Pricing Schema"
            placeholder="Select Pricing Schema"
            value={pricingSchemaOptions.find((opt) => opt.value === pricing_schema) ?? null}
            onChange={(opt) => setPricingSchema(opt.value)}
            onClear={() => setPricingSchema('')}
            getLabel={(opt) => opt.label}
            data={pricingSchemaOptions}
            error={FormState?.errors?.pricing_schema as string | undefined}
            required
          />

          {pricing_schema == 'weight_base' && (
            <SelectDropdown<{ label: string; value: string }>
              label="Unit"
              placeholder="Select Unit"
              value={unitOptions.find((opt) => opt.value === unit) ?? null}
              onChange={(opt) => setUnit(opt.value)}
              onClear={() => setUnit('')}
              getLabel={(opt) => opt.label}
              data={unitOptions}
              error={FormState?.errors?.unit as string | undefined}
              required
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
                <tr>
                  <th className="text-left">Area</th>
                  <th className=""></th>
                </tr>
              </thead>
              <tbody>
                {routes?.map((i: any, k: number) => (
                  <tr key={k}>
                    <td className="p-2">
                      <AreaSelect
                        initValue={i?.selectedArea} placeholder="search area name"
                        value={i?.selectedArea}
                        onChange={(v) => handleAreaChange(k, v)}
                        autoload
                        size="xs"
                        error={(FormState?.errors?.['routes.' + k + '.area_id'] || FormState?.errors?.routes) as string | undefined}
                      />
                    </td>
                    <td className="text-right">
                      <Button size="md" variant="error" onClick={() => removeRoutes(k)}>
                        <FaRegTimesCircle className="h-4 w-4" />
                      </Button>

                    </td>
                  </tr>

                ))}

                <tr>
                  <td colSpan={2} className="text-center p-2">
                    <Button size="xs" className="w-full" variant="info" onClick={() => addRoutes()}>
                        <FaPlusCircle className="h-4 w-4" /> Tamah Area
                      </Button>

                  </td>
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
