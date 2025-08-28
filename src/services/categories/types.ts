export interface Category {
  id?: string;
  parent_id?: string;
  hs_code?: string;
  name_id?: string;
  name_en?: string;
  hs_level?: string;
  is_deleted?: boolean;
  parent?: object | null;
}
