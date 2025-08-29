import React, { useEffect, useRef, useState } from "react";
import debounce from "lodash.debounce";
import { Loader2, ChevronDown } from "lucide-react";

import { useArea } from "../../services/area/hooks";
import { Input } from "../ui";

interface Option {
  label: string;
  value: any;
}

interface RegionSelectProps {
  value?: Option | null;
  onChange: (value: Option | null) => void;
  initValue?: Option | null;
  type?: string;
  subtype?: string;
  parent_id?: string;
  autoload?: boolean;
  placeholder?: string;
  required?: boolean;
  label?: string;
  disabled?: boolean;
  error?: string;
  size?: "xs" | "md" | "lg";
}

const RegionSelect: React.FC<RegionSelectProps> = ({
  value,
  onChange,
  initValue,
  type = "",
  subtype = "",
  parent_id = "",
  autoload = false,
  placeholder = "Search",
  label = "",
  required = false,
  disabled = false,
  error= "",
  size = "md",
}) => {
  const sizeClass = size === "xs" ? "input-xs	" : size === "lg" ? "input-lg" : "input-md";

  const { getArea, getAreaResult } = useArea();

  const [inputValue, setInputValue] = useState(initValue?.label || "");
  const [options, setOptions] = useState<Option[]>([]);
  const [originalOptions, setOriginalOptions] = useState<Option[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);

  // Detect click outside to close dropdown
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("mousedown", handler);
    return () => window.removeEventListener("mousedown", handler);
  }, []);


  // Autoload on mount or when defaultValue provided
  useEffect(() => {
    if (disabled) {
      setInputValue("");
      return;
    }

    if ((autoload) && !disabled) {
      getArea({
        search: "",
        type,
        subtype,
        parent_id,
        order_by: "name",
        limit: 40,
      });
    }
  }, [autoload, type, subtype, parent_id, disabled]);

  // Update options from getArea result
  useEffect(() => {
    if (getAreaResult.isSuccess) {
        const raw = getAreaResult.data?.data;

        if (Array.isArray(raw)) {
        const mapped = raw.map((item: any) => ({
            label: item.name,
            value: item,
        }));

        setOptions(mapped);
        if (autoload && originalOptions?.length == 0) setOriginalOptions(mapped);
        } else {
        // Handle data: null or malformed
        setOptions([]);
        }

        setLoading(false);
    }

    if (getAreaResult.isError) {
        setOptions([]);
        setLoading(false);
    }
}, [getAreaResult]);

useEffect(() => {
  if (initValue && !hasInitialized.current) {
    onChange(initValue);
    setInputValue(initValue.label);
    hasInitialized.current = true;
  }
}, [initValue, onChange]);

  // Debounced search
  const search = debounce((q: string) => {
    setLoading(true);
    getArea({
      search: q,
      type,
      subtype,
      parent_id,
      order_by: "name",
    });
  }, 400);

  // Handle input typing
  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInputValue(val);
    setIsOpen(true);

    if (val.length >= 3) {
      search(val);
    } else if (autoload) {
      setOptions(originalOptions); // restore original list
    } else {
      setOptions([]);
    }
  };

  // Handle selecting an option
  const handleSelect = (option: Option) => {
    onChange(option);
    setInputValue(option.label);
    setIsOpen(false);
  };

  // Clear selection and reset list
  const handleClear = () => {
    setInputValue("");
    onChange(null);
    if (autoload) {
      setOptions(originalOptions);
    } else {
      setOptions([]);
    }
    setIsOpen(true);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <Input
        className={`input input-bordered w-full pr-10 ${sizeClass}`}
        label={label}
        value={inputValue}
        onChange={handleInput}
        placeholder={placeholder}
        required={required}
        onFocus={() => setIsOpen(true)}
        disabled={disabled}
        error={error}
        suffix={
          (inputValue || value) ? (
            <button
              onClick={handleClear}
              type="button"
              className="text-base-content/50 hover:text-error px-1"
            >
              ×
            </button>
          ) : loading ? (
            <Loader2 className="animate-spin w-4 h-4 text-base-content/50" />
          ) : (
            <ChevronDown className="w-4 h-4 text-base-content/50" />
          )
        }
      />

      {isOpen && (
        <ul className="absolute top-full left-0 right-0 mt-1 z-50 bg-base-100 border border-base-300 rounded-box shadow max-h-60 overflow-y-auto">
          {loading ? (
            <li className="px-4 py-2 text-sm text-base-content/50">Loading...</li>
          ) : options.length > 0 ? (
            options.map((option) => (
              <li key={option.value.id}>
                <button
                  className="w-full text-left px-4 py-2 hover:bg-base-200 text-sm"
                  onClick={() => handleSelect(option)}
                >
                  {option.label}
                </button>
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-sm text-base-content/50">No results</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default RegionSelect;