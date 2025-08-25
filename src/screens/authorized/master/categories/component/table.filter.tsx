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
    filter: (params: { parent_id: string; level: string }) => void;
  };
}

const TableFilter = ({ table }: TableFilterProps) => {
  type ParentValue = { id: string | number; [key: string]: any };

  const [selectedParent, setSelectedParent] = useState<{label: string; value: ParentValue;} | null>(null);
  const [level, setLevel] = useState<string>("");

  const handleClear = () => {
    setSelectedParent(null);
    setLevel("");
  };

  const handleFilter = () => {
    table.filter({ parent_id: selectedParent?.value?.id ?  String(selectedParent?.value?.id): '', level: level });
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
            <CategorySelect label="Parent" initValue={selectedParent} placeholder="search name" value={selectedParent} onChange={(v) => setSelectedParent(v)} />

            <Select
              label="Level"
              className="capitalize"
              options={[
                { label: "Choose One", value: "", disabled: true },
                { label: "Chapter", value: "chapter" },
                { label: "Hading", value: "heading" },
                { label: "Subheading", value: "subheading" },
                { label: "Item", value: "item" },
              ]}
              value={level}
              onChange={(e) => setLevel(e?.target?.value)}
            />
          </div>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableFilter;
