import { useState } from "react";
import { IoFunnel } from "react-icons/io5";

import { type TypeOptions, defaultTypeOptions, SubtypeOptions} from "./type";


import {
  Button,
  Dropdown,
  Select,
} from "@/components";

interface TableFilterProps {
  typeOptions?: TypeOptions;
  table: {
    boot(): unknown;
    filter: (params: { type: string, subtype: string }) => void;
  };
}

const TableFilter = ({
  table,
  typeOptions = defaultTypeOptions,
}: TableFilterProps) => {
  const [type, setType] = useState<string>("");
  const [subtype, setSubtype] = useState<string>("");

  const handleClear = () => {
    setType("");
    setSubtype("");
  };

  const handleFilter = () => {
    table.filter({ type, subtype });
  };

  return (
    <div>
      <Dropdown
        position="end"
        trigger={
          <Button size="sm" styleType="soft">
            <IoFunnel />
          </Button>
        }
        contentClassName="w-md p-4"
      >
        <div>
          <div className="flex place-items-center place-content-between mb-3">
            <div className="font-semibold">Filter</div>
            <div className="gap-2 flex place-items-center">
              <Button size="sm" styleType="soft" onClick={handleClear}>
                Clear
              </Button>
              <Button variant="primary" size="sm" onClick={handleFilter}>
                Show
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <Select
              label="Type"
              className="capitalize"
              options={typeOptions.data}
              value={type}
              onChange={(e) => setType(e?.target?.value)}
            />

            <Select
              label="Subtype"
              className="capitalize"
              options={SubtypeOptions}
              value={subtype}
              onChange={(e) => setSubtype(e?.target?.value)}
            />
          </div>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableFilter;
