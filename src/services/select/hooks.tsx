// services/select/hooks.ts
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../reducer';

import { useLazyGetSelectableQuery } from './api';
import { initialized, setFilter, setLimit, setLoading, setQueryString, setSearch, setSelect, setSorting } from './slice';
import type { SelectState } from './types';

type SelectConfig = Partial<SelectState>;

const useSelect = (name: string, config: SelectConfig, autoLoad = false) => {
  const dispatch = useDispatch();
  const selectState = useSelector((state: RootState) => state?.select?.data[name]);

  const [triggerFetch] = useLazyGetSelectableQuery();

  const fetchData = async (state: SelectState) => {
    try {
      dispatch(setLoading({ name, loading: true }));

      const res: any = await triggerFetch({ url: state.url, select: state }).unwrap();

      const isSuccess = res?.message === 'success';
      const data = isSuccess ? res?.data ?? null : null;
      const isEmpty = Array.isArray(data) ? data.length === 0 : !data;

      dispatch(
        setSelect({
          name,
          select: {
            ...state,
            data,
            isEmpty,
            loading: false,
          },
        }),
      );
    } catch (err) {
      if (import.meta.env.DEV) console.error('select/fetch error:', err);
      dispatch(
        setSelect({
          name,
          select: {
            ...state,
            data: null,
            isEmpty: true,
            loading: false,
          },
        }),
      );
    }
  };

  const boot = () => {
    // config wins over any stale store state for initial boot
    const merged: SelectState = {
      ...(selectState ?? {}),
      ...config,
      filter: {
        ...(selectState?.filter ?? {}),
        ...(config?.filter ?? {}),
      },
    };

    // only fetch if autoload is on AND we haven't booted this name before
    const shouldFetch = autoLoad && !selectState?.booted && !!merged.url;

    dispatch(initialized({ name, config: merged }));

    if (shouldFetch) {
      fetchData(merged);
    }
  };

  // 🚀 Auto-boot once per `name`
  useEffect(() => {
    boot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]); // only changes when the logical select "instance" changes

  const refetch = () => {
    if (!selectState) return;
    fetchData(selectState);
  };

  const updateAndFetch = (updates: Partial<SelectState>) => {
    if (!selectState) return;
    const newState: SelectState = { ...selectState, ...updates };
    fetchData(newState);
  };

  // Public setters
  const onLimitChange = (limit: number) => {
    dispatch(setLimit({ name, limit }));
    updateAndFetch({ limit });
  };

  const onSorted = (sorting: string) => {
    dispatch(setSorting({ name, sorting }));
    updateAndFetch({ sorting });
  };

  const onSearched = (text: string) => {
    dispatch(setSearch({ name, text }));
    updateAndFetch({ search: text });
  };

  const onQueryString = (qs: string) => {
    dispatch(setQueryString({ name, queryString: qs }));
    updateAndFetch({ queryString: qs });
  };

  const onFilter = (field: string | Record<string, unknown>, value?: unknown) => {
    if (!selectState) return;

    let newFilter: Record<string, unknown> = { ...(selectState.filter || {}) };

    if (typeof field === 'object' && field !== null) {
      newFilter = { ...newFilter, ...field };
    } else if (typeof field === 'string') {
      newFilter[field] = value;
    }

    dispatch(setFilter({ name, field, value }));
    updateAndFetch({ filter: newFilter });
  };

  // Handy flags
  const loading = !!selectState?.loading;
  const isEmpty = !!selectState?.isEmpty;

  return {
    // state
    State: selectState,
    loading,
    isEmpty,
    data: selectState?.data,

    // lifecycle
    boot, // still exposed if you need a manual re-boot
    refetch,

    // controls
    setLimit: onLimitChange,
    setSorting: onSorted,
    setSearch: onSearched,
    setQueryString: onQueryString,
    setFilter: onFilter,
  };
};

export default useSelect;
