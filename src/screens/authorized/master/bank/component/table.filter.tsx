import { useState } from "react";
import { IoFunnel } from "react-icons/io5";

import {
  Button,
  Dropdown,
  Select,
} from "@/components";

import CategorySelect from "@/components/select-remote/category";

interface TableFilterProps {
  table: {
    boot(): unknown;
    filter: (params: { payment_type: string }) => void;
  };
}

const TableFilter = ({ table }: TableFilterProps) => {
  type ParentValue = { id: string | number; [key: string]: any };

  const [selectedParent, setSelectedParent] = useState<{label: string; value: ParentValue;} | null>(null);
  const [payment_type, setPaymentType] = useState<string>("");

  const handleClear = () => {
    setPaymentType("");
  };

  const handleFilter = () => {
    table.filter({ payment_type });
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
              label="Payment Type"
              className="capitalize"
              options={[
                { label: "Choose One", value: "", disabled: true },
                { label: "Manual Transfer", value: "manual_transfer" },
                { label: "Bank Transfer", value: "bank_transfer" },
                { label: "QRIS", value: "qris" },
                { label: "Gopay", value: "gopay" },
                { label: "shopeepay", value: "shopeepay" },
                { label: "Mandiri Va", value: "echannel" },
              ]}
              value={payment_type}
              onChange={(e) => setPaymentType(e?.target?.value)}
            />
          </div>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableFilter;
