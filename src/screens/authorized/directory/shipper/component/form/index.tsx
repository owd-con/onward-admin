import { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import {
  Button,
  Divider,
  Input,
  Modal,
  Select,
} from "@/components";
import { useUsergroup } from "@/services/usergroup/hooks";
import { useCompanies } from "@/services/companies/hooks";
import type { RootState } from "@/services/store";
import RegionSelect from "@/components/select-remote/region";
import SelectDropdown from '@/components/select-dropdown';

import { type ShipperData, type UserFormState, type EntitiesOptions, type TopOptions, defaultEntitiesOptions,  defaultTopOptions} from "../type";

interface FormSectionProps {
  data?: ShipperData;
  entitiesOptions?: EntitiesOptions;
  topOptions?: TopOptions;
  onClose: () => void;
}

const FormSection = ({
  data,
  entitiesOptions = defaultEntitiesOptions,
  topOptions = defaultTopOptions,
  onClose,
}: FormSectionProps) => {
  const FormState = useSelector((state: RootState) => state.form);
  const [formUser, setFormUser] = useState<UserFormState>({
    usergroup_id: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    confirm_password: ''
  });
  const [ug, setUg] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [brand, setBrand] = useState<string>("");
  const [entities, setEntities] = useState<string>("");
  const [industry, setIndustry] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [top, setTop] = useState<number>(0);
  const hasInitialized = useRef(false);

  const { getUsergroup, getUsergroupResult} = useUsergroup();

  const {
    createCompanies,
    createCompaniesResult,
    updateCompanies,
    updateCompaniesResult,
  } = useCompanies();

  const onSubmit = async () => {
    const payload: {
      type: string;
      name: string;
      brand: string;
      entities: string;
      industry: string;
      phone: string;
      address: string;
      region_id: string;
      terms_of_payment: number;
      user?: UserFormState;
    } = {
      type: "shipper",
      name,
      brand,
      entities,
      industry,
      phone,
      address,
      region_id: selectedVillage?.value?.id ? String(selectedVillage?.value?.id) : "",
      terms_of_payment: top,
    };

    if (!data) {
      formUser.phone = phone,
      formUser.usergroup_id = ug
      formUser.confirm_password = formUser?.password
      payload.user = formUser
    }

    if (data) {
      updateCompanies({ id: data?.id, payload });
    } else {
      createCompanies(payload);
    }
  };

  useEffect(() => {
    getUsergroup({search: 'shipper'});
  }, []);

  useEffect(() => {
    if (getUsergroupResult?.isSuccess) {
      setUg(getUsergroupResult?.data?.data?.[0].id)
    }

  }, [getUsergroupResult]);

  type AreaValue = { id: string | number; [key: string]: any };

  const [selectedProvince, setSelectedProvince] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const [selectedRegency, setSelectedRegency] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const [selectedDistrict, setSelectedDistrict] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const [selectedVillage, setSelectedVillage] = useState<{
    label: string;
    value: AreaValue;
  } | null>(null);

  const handleProviceChange = (value: { label: string; value: object } | null) => {
    if (
      value &&
      value.value &&
      typeof value.value === "object" &&
      "id" in value.value
    ) {
      setSelectedProvince({
        label: value.label,
        value: value.value as AreaValue,
      });
    } else {
      setSelectedProvince(null);
    }
    setSelectedRegency(null);
    setSelectedDistrict(null);
    setSelectedVillage(null);
  };

  const handleRegencyChange = (value: { label: string; value: object } | null) => {
      if (
        value &&
        value.value &&
        typeof value.value === "object" &&
        "id" in value.value
      ) {
        setSelectedRegency({
          label: value.label,
          value: value.value as AreaValue,
        });
        setSelectedDistrict({
          label: "",
          value: { id: "" }
        });
      } else {
        setSelectedRegency(null);
        setSelectedDistrict(null);
      }
      setSelectedVillage(null);
    };

  const handleDistrictChange = (value: { label: string; value: object } | null) => {
    if (value && value.value && typeof value.value === "object" && "id" in value.value) {
      setSelectedDistrict({
        label: value.label,
        value: value.value as AreaValue,
      });
    } else {
      setSelectedDistrict(null);
    }
    setSelectedVillage(null);
  };

  const handleVillageChange = (value: { label: string; value: object } | null) => {
    if (value && value.value && typeof value.value === "object" && "id" in value.value) {
      setSelectedVillage({
        label: value.label,
        value: value.value as AreaValue,
      });
    } else {
      setSelectedVillage(null);
    }
  };

  useEffect(() => {
    if (createCompaniesResult?.isSuccess || updateCompaniesResult?.isSuccess) {
      onClose();
    }
  }, [createCompaniesResult, updateCompaniesResult]);

  useEffect(() => {
    if (data && !hasInitialized.current) {
      setName(data?.name);
      setEntities(data?.entities);
      setIndustry(data?.industry);
      setPhone(data?.phone);
      setAddress(data?.address);
      setTop(data?.terms_of_payment);

      if (data?.region) {
          const region = data?.region;

          if(region.subtype === 'village') {
            setSelectedProvince({ label: region.administrative_area?.province, value: {id: region.administrative_area?.province_id} });
            setSelectedRegency({ label: region.administrative_area?.regency, value: {id: region.administrative_area?.regency_id} });
            setSelectedDistrict({ label: region.administrative_area?.district, value: {id: region.administrative_area?.district_id} });
            setSelectedVillage({ label: region.name, value: region });
          }
      }
      hasInitialized.current = true;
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
          {data ? "Update Shipper" : "Create New Shipper"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className={!data ? 'grid grid-cols-1 lg:grid-cols-2 gap-2': ''}>
          <div className={data ? 'grid grid-cols-1 lg:grid-cols-2 gap-2': ''}>
            {!data && (
              <span>Information Shipper</span>
            )}
            <Input
              label="Name"
              required
              value={name}
              onChange={(v) => setName(v?.target?.value)}
              error={FormState?.errors?.name as string | undefined}
            />
            <Input
              label="Brand"
              value={brand}
              onChange={(v) => setBrand(v?.target?.value)}
              error={FormState?.errors?.brand as string | undefined}
            />

            <SelectDropdown<{ label: string; value: string }>
              label="Entities"
              placeholder="Select Entities"
              required
              value={entitiesOptions.data.find((opt) => opt.value === entities) ?? null}
              onChange={(opt) => setEntities(opt.value)}
              onClear={() => setEntities('')}
              getLabel={(opt) => opt.label}
              data={entitiesOptions.data}
              error={FormState?.errors?.entities as string | undefined}
            />

            <Input
              label="Industry"
              value={industry}
              onChange={(v) => setIndustry(v?.target?.value)}
              error={FormState?.errors?.industry as string | undefined}
            />

            <Input
              label="Phone"
              required
              value={phone}
              onChange={(v) => setPhone(v?.target?.value)}
              error={(FormState?.errors?.phone || FormState?.errors?.['user.phone'])  as string | undefined}
            />

            <RegionSelect label="Province" initValue={selectedProvince} placeholder="search provice name" required  value={selectedProvince} onChange={handleProviceChange} subtype="province" autoload />

            <RegionSelect label="Regency" initValue={selectedRegency} placeholder="search regency name" required  disabled={!selectedProvince} value={selectedRegency} onChange={handleRegencyChange} subtype="regency" parent_id={selectedProvince?.value?.id ? String(selectedProvince?.value?.id) : undefined} autoload />

            <RegionSelect label="District" initValue={selectedDistrict}  placeholder="search district name" required  disabled={!selectedRegency} value={selectedDistrict} onChange={handleDistrictChange} subtype="district" parent_id={selectedRegency?.value?.id ? String(selectedRegency?.value?.id) : undefined} autoload />

            <RegionSelect label="Village" initValue={selectedVillage} placeholder="search village name" required  disabled={!selectedDistrict} value={selectedVillage} onChange={handleVillageChange} subtype="village" parent_id={selectedDistrict?.value?.id ? String(selectedDistrict?.value?.id) : undefined} autoload
              error={(FormState?.errors?.region_id || FormState?.errors?.['region_id'])  as string | undefined} />

            <Input
              label="Address"
              type="textarea"
              required
              value={address}
              onChange={(v) => setAddress(v?.target?.value)}
              error={FormState?.errors?.address as string | undefined}
            />

            <SelectDropdown<{ label: string; value: string }>
              label="Terms Of Payment"
              placeholder="Select Terms Of Payment"
              value={topOptions.data.find((opt) => opt.value === top) ?? null}
              onChange={(opt) => setTop(opt.value)}
              onClear={() => setTop('')}
              getLabel={(opt) => opt.label}
              data={topOptions.data}
              error={FormState?.errors?.terms_of_payment as string | undefined}
            />
          </div>

          {!data && (
            <div>
              <span>Information User</span>
              <Input
                label="First Name"
                required
                value={formUser?.first_name}
                onChange={(e) => setFormUser((prev) => ({ ...prev, first_name: e.target.value }))}
                error={FormState?.errors?.['user.first_name'] as string | undefined}
              />
              <Input
                label="Last Name"
                required
                value={formUser?.last_name}
                onChange={(e) => setFormUser((prev) => ({ ...prev, last_name: e.target.value }))}
                error={FormState?.errors?.['user.last_name'] as string | undefined}
              />
              <Input
                label="Email"
                required
                value={formUser?.email}
                onChange={(e) => setFormUser((prev) => ({ ...prev, email: e.target.value }))}
                error={FormState?.errors?.['user.email'] as string | undefined}
              />
              <Input
                label="Username"
                required
                value={formUser?.username}
                onChange={(e) => setFormUser((prev) => ({ ...prev, username: e.target.value }))}
                error={FormState?.errors?.['user.username'] as string | undefined}
              />
              <Input
                label="Password"
                required
                value={formUser?.password}
                onChange={(e) => setFormUser((prev) => ({ ...prev, password: e.target.value }))}
                error={FormState?.errors?.['user.password'] as string | undefined}
              />
            </div>
          )}
        </div>
      </Modal.Body>
      <Divider />
      <Modal.Footer>
        <Button shape="wide" onClick={() => onClose()}>Cancel</Button>
        <Button
          variant="primary"
          shape="wide"
          onClick={onSubmit}
          isLoading={
            createCompaniesResult?.isLoading || updateCompaniesResult?.isLoading
          }
        >
          Save
        </Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
