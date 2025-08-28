// select/types.ts
export interface SelectState {
  url: string;
  filter: Record<string, any>;
  sorting: string;
  limit: number;
  queryString: string;
  search: string;
  isEmpty: boolean;
  data: any;
  loading: boolean;
  booted?: boolean;
}

export interface SelectQueryParams {
  limit?: number;
  search?: string;
  order_by?: string;
  [key: string]: string | number | boolean | undefined; // for dynamic filters
}

export interface SelectSliceState {
  data: Record<string, SelectState>;
}

export interface ApiResponse<T = any> {
  message: string;
  data: T;
  meta?: { total?: number };
}
