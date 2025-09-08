export interface ServiceData {
  id: string | '';
  parent_id?: string;
  level?: string;
  name?: string;
  mode?: string;
  parent?: any;
}

export const levelOptions: { label: string; value: string }[] = [
  { label: 'Service', value: 'service' },
  { label: 'Type', value: 'type' },
  { label: 'Variant', value: 'variant' },
];

export const modaOptions: { label: string; value: string }[] = [
  { label: 'Automatic', value: 'Automatic' },
  { label: 'Air', value: 'AIR' },
  { label: 'Sea', value: 'SEA' },
  { label: 'Road', value: 'ROAD' },
];
