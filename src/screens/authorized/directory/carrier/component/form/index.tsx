import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Button,
  Divider,
  Input,
  Modal,
  Select,
  type SelectOption,
} from "@/components";
import { useUsergroup } from "@/services/usergroup/hooks";
import { useArea } from "@/services/area/hooks";
import { useCompanies } from "@/services/companies/hooks";
import type { RootState } from "@/services/store";
import { type CarrierData, type UserFormState, type EntitiesOptions, type TopOptions, defaultEntitiesOptions,  defaultTopOptions} from "../type";

interface FormSectionProps {
  data?: CarrierData;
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
  const [optionsRegion, setOptionsRegion] = useState<Array<SelectOption>>([]);

  const [ug, setUg] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [brand, setBrand] = useState<string>("");
  const [entities, setEntities] = useState<string>("");
  const [industry, setIndustry] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [region, setRegion] = useState<string>("");
  const [top, setTop] = useState<number>(0);

  const { getArea, getAreaResult } = useArea();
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
      type: "carrier",
      name,
      brand,
      entities,
      industry,
      phone,
      address,
      region_id: region,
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
    getArea({});

    getUsergroup({search: 'carrier'});
  }, []);

  useEffect(() => {
    if (getAreaResult?.isSuccess) {
      const u: SelectOption[] = [
        {
          label: "Choose One",
          value: "",
          disabled: true,
        },
      ];

      getAreaResult?.data?.data?.forEach(
        (e: { name: string; id: string }) => {
          u.push({
            label: e?.name,
            value: e?.id,
          });
        }
      );

      setOptionsRegion(u);
    }

    if (getUsergroupResult?.isSuccess) {
      setUg(getUsergroupResult?.data?.data?.[0].id)
    }

  }, [getAreaResult, getUsergroupResult]);

  useEffect(() => {
    if (createCompaniesResult?.isSuccess || updateCompaniesResult?.isSuccess) {
      onClose();
    }
  }, [createCompaniesResult, updateCompaniesResult]);

  useEffect(() => {
    if (data) {
      setName(data?.name);
      setEntities(data?.entities);
      setIndustry(data?.industry);
      setPhone(data?.phone);
      setAddress(data?.address);
      setRegion(data?.region?.id);
      setTop(data?.terms_of_payment);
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
          {data ? "Update Carrier" : "Create New Carrier"}
        </span>
      </Modal.Header>
      <Divider />
      <Modal.Body className="space-y-2 lg:space-y-4 overflow-auto scroll-smooth !max-h-[calc(100vh-300px)]">
        <div className={!data ? 'grid grid-cols-1 lg:grid-cols-2 gap-2': ''}>
          <div className={data ? 'grid grid-cols-1 lg:grid-cols-2 gap-2': ''}>
            {!data && (
              <span>Information Carrier</span>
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

            <Select
              label="Entities"
              className="capitalize"
              required
              options={entitiesOptions.data}
              value={entities}
              onChange={(e) => setEntities(e?.target?.value)}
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

            <Select
              label="Region"
              className="capitalize"
              required
              options={optionsRegion}
              value={region}
              onChange={(e) => setRegion(e?.target?.value)}
              error={FormState?.errors?.region_id as string | undefined}
            />

            <Input
              label="Address"
              type="textarea"
              required
              value={address}
              onChange={(v) => setAddress(v?.target?.value)}
              error={FormState?.errors?.address as string | undefined}
            />

            <Select
              label="Terms Of Payment"
              className="capitalize"
              options={topOptions.data}
              value={top}
              onChange={(e) => setTop(Number(e?.target?.value))}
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
        <Button onClick={() => onClose()}>Cancel</Button>
      </Modal.Footer>
    </Modal.Wrapper>
  );
};

export default FormSection;
