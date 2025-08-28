export interface PlacesData {
  id: string;
  parent_id?: string;
  code?: string;
  name?: string;
  type?: string;
  subtype?: string;
  postal_code?: string;
  latitude?: number;
  longitude?: number;
  administrative_area: any;
}

export const placeTypeOptions: { label: string; value: string }[] = [
  { label: 'Region', value: 'region' },
  { label: 'Seaport', value: 'seaport' },
  { label: 'Airport', value: 'airport' },
  { label: 'Place', value: 'place' },
];

export const placeSubtypeOptions: {
  label: string;
  value: string;
  type: string;
}[] = [
  { label: 'Country', value: 'country', type: 'region' },
  { label: 'Province', value: 'province', type: 'region' },
  { label: 'Regency', value: 'regency', type: 'region' },
  { label: 'District', value: 'district', type: 'region' },
  { label: 'Village', value: 'village', type: 'region' },
  { label: 'Container', value: 'container', type: 'seaport' },
  { label: 'Roro', value: 'roro', type: 'seaport' },
  { label: 'Domestic', value: 'domestic', type: 'airport' },
  { label: 'International', value: 'international', type: 'airport' },
];
