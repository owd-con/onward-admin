import type { SelectQueryParams, SelectState } from './types';

export function buildParams(select: Partial<SelectState>): SelectQueryParams {
  const params: SelectQueryParams = {
    limit: select.limit,
    search: select.search?.toString().trim(),
    order_by: select.sorting,
  };

  Object.keys(params).forEach((k) => {
    const v = params[k];
    if (v === '' || v === null || v === undefined) {
      delete params[k];
    }
  });

  if (select.filter) {
    for (const key of Object.keys(select.filter)) {
      const value = select.filter[key];
      if (value !== '' && value !== null && value !== undefined) {
        params[key] = Array.isArray(value) ? value.join(',') : value;
      }
    }
  }

  return params;
}
