export type ShipperData = {
  id: string;
  name: string;
  brand: string;
  entities: string;
  industry: string;
  phone: string;
  address: string;
  region: any;
  terms_of_payment: number;
  owner_user: any,
  user: any,
  is_verified: boolean;
  files: any;
};

export type UserFormState = {
  usergroup_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  confirm_password: string;
}

export type EntitiesOptions = {
  data: { value: string; label: string }[];
};

export const defaultEntitiesOptions: EntitiesOptions = {
  data: [
    { value: "", label: "Choose One"},
    { value: "PT", label: "PT" },
    { value: "CV", label: "CV" },
    { value: "Firma", label: "Firma" },
    { value: "UD", label: "UD" },
    { value: "BUMN", label: "BUMN" },
    { value: "Koperasi", label: "Koperasi" },
    { value: "Yayasan", label: "Yayasan" },
  ],
};

export type TopOptions = {
  data: { value: number; label: string }[];
};

export const defaultTopOptions: TopOptions = {
  data: [
    { value: 0, label: "Choose One"},
    { value: 7, label: "7 Hari" },
    { value: 15, label: "15 Hari" },
    { value: 30, label: "30 Hari" },
    { value: 45, label: "45 Hari" },
  ],
};