import { Button, Dropdown, Input } from '@/components';
import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';

export type KeyLike = string | number;

// Minimal meta we need
export type RemoteMetaBase = {
  page: number;
  has_next: boolean;
};

// Default meta (extendable)
export type RemoteMetaDefault = RemoteMetaBase & {
  total_pages: number;
};

// Common async-state shape (like RTK Query results)
export type AsyncState<D> = {
  data?: D;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
};

export type PaginatedPayload<T, M extends RemoteMetaBase = RemoteMetaDefault> = {
  data: T[];
  meta: M;
};

export type RemoteDropdownProps<T, M extends RemoteMetaBase = RemoteMetaDefault> = {
  label?: string;
  value: T | null;
  onChange?: (value: T) => void;
  onClear?: () => void;
  placeholder?: string;
  suffix?: React.ReactNode;
  prefix?: React.ReactNode;

  renderItem?: (item: T) => React.ReactNode;
  getLabel?: (item: T) => string;

  /** Trigger fetch (page, search) */
  fetchData?: (page: number, search?: string) => void;

  /** Async result (generic + minimal constraints) */
  hook?: AsyncState<PaginatedPayload<T, M>>;

  /** Fallback local data (non-remote) */
  data?: T[];

  /** Optional classNames */
  className?: string;
  dropdownClassName?: string;
  contentClassName?: string;
  error?: string;
  required?: boolean;
};

const RemoteDropdown = <T,>({ label, value, onChange, onClear, placeholder, prefix, suffix, renderItem, getLabel, fetchData, hook, data = [], required, error }: RemoteDropdownProps<T>) => {
  const [open, setOpen] = useState(false);
  const [currentData, setCurrentData] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [search, setSearch] = useState('');
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleInputChange = (val: string) => {
    setSearch(val);

    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      fetchData?.(1, val);
    }, 300);
  };

  // optional: clear timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, []);

  const listRef = useRef<HTMLDivElement>(null);

  // Watch result from hook
  useEffect(() => {
    if (hook && hook.isSuccess && hook.data) {
      const res = hook.data;
      setCurrentData((prev) => (res.meta.page === 1 ? res.data : [...prev, ...res.data]));
      setPage(res.meta.page);
      setHasNext(res.meta.has_next);
    } else {
      setCurrentData(data);
    }
  }, [hook?.data, hook?.isSuccess]);

  // Initial fetch or search
  useEffect(() => {
    if (open && hook) fetchData?.(1, search);
  }, [open, search]);

  // Infinite scroll
  const handleScroll = () => {
    if (!listRef.current || !hasNext || hook?.isLoading) return;
    const { scrollTop, scrollHeight, clientHeight } = listRef.current;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      fetchData?.(page + 1, search);
    }
  };

  return (
    <Dropdown
      trigger={
        <Input
          required={required}
          label={label}
          placeholder={placeholder}
          className="flex-1"
          value={(value ? getLabel?.(value) ?? String(value) : '') || search}
          prefix={prefix}
          suffix={
            value ? (
              <Button onClick={onClear} onMouseDown={(e) => e.preventDefault()} variant="error" shape="circle" size="xs" styleType="soft" className="text-error hover:text-base-100">
                &times;
              </Button>
            ) : (
              suffix
            )
          }
          error={error}
          onFocus={() => setOpen(true)}
          onChange={(e) => handleInputChange(e.target.value)}
        />
      }
      open={open}
      className="flex-1 w-full"
      contentClassName="px-0 w-full"
    >
      <div ref={listRef} onScroll={handleScroll} className="max-h-80 overflow-auto border border-base-200 rounded">
        {currentData.map((item, i) => (
          <div
            key={i}
            className={clsx('px-2 py-3 border-b border-base-200 hover:bg-base-200 cursor-pointer', item === value && 'text-primary bg-primary/5 ')}
            onClick={() => {
              onChange?.(item);
              setSearch('');
              setOpen(false);
            }}
          >
            {renderItem ? renderItem(item) : getLabel?.(item) ?? String(item)}
          </div>
        ))}

        {hook?.isLoading && <div className="p-2 text-center">Loading...</div>}
        {!hook?.isLoading && currentData.length === 0 && <div className="p-2 text-center text-gray-500">No data</div>}
        {hook?.isError && !hook?.isLoading && <div className="p-2 text-center text-red-500">Failed to load data</div>}
      </div>
    </Dropdown>
  );
};

export default RemoteDropdown;
