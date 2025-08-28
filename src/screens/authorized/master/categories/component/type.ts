export interface CategoryData {
  id: string;
  parent_id?: string;
  hs_level?: string;
  hs_code?: string;
  name_id?: string;
  name_en?: string;
  parent?: any;
}

export const hsLevelOptions: { label: string; value: string }[] = [
  { label: 'Chapter', value: 'chapter' },
  { label: 'Heading', value: 'heading' },
  { label: 'Subheading', value: 'subheading' },
  { label: 'Item', value: 'item' },
];
