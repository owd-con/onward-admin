export interface UserData {
  id: string | number;
  usergroup_id?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  username?: string;
  usergroup?: any;
}

export const statusOptions: { label: string; value: string }[] = [
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
  { label: 'Banned', value: 'banned' },
  { label: 'Suspend', value: 'suspended' },
];