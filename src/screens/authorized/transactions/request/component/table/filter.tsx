import { useState } from "react";
import { IoFunnel } from "react-icons/io5";

import {
  Button,
  Dropdown,
  Select,
} from "@/components";

interface TableFilterProps {
  table: {
    boot(): unknown;
    filter: (params: { status: string, type: string }) => void;
  };
}

const TableFilter = ({ table }: TableFilterProps) => {
  const [status, setStatus] = useState<string>("");
  const [type, setType] = useState<string>("");

  const handleClear = () => {
    setStatus("");
    setType("");
  };

  const handleFilter = () => {
    table.filter({ status, type });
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

          <div className="grid grid-cols-2 lg:grid-cols-2 gap-3">
            <Select
              label="Status"
              className="capitalize"
              options={[
                { label: "Choose One", value: "", disabled: true },
                { label: "Submitted", value: "submitted" },
                { label: "Offered", value: "offered" },
                { label: "Accepted", value: "accepted" },
                { label: "Closed", value: "closed" },
              ]}
              value={status}
              onChange={(e) => setStatus(e?.target?.value)}
            />
            <Select
              label="Delivery Type"
              className="capitalize"
              options={[
                { label: "Choose One", value: "", disabled: true },
                { label: "DOOR TO DOOR", value: "DOOR TO DOOR" },
                { label: "DOOR TO PORT", value: "DOOR TO PORT" },
                { label: "PORT TO PORT", value: "PORT TO PORT" },
                { label: "PORT TO DOOR", value: "PORT TO DOOR" },
              ]}
              value={type}
              onChange={(e) => setType(e?.target?.value)}
            />
          </div>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableFilter;
