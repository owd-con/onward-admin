import { useEffect, useState } from "react";
import {
  Button,
  Dropdown,
  Select,
  type SelectOption,
} from "../../../../components";
import { IoFunnel } from "react-icons/io5";
import { useUsergroup } from "../../../../services/usergroup/hooks";

interface TableFilterProps {
  table: {
    boot(): unknown;
    filter: (params: { usergroup_id: string; status: string }) => void;
  };
}

const TableFilter = ({ table }: TableFilterProps) => {
  const [usergroup, setUsergroup] = useState<Array<SelectOption>>([]);
  const [ug, setUG] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const { getUsergroup, getUsergroupResult } = useUsergroup();

  const handleClear = () => {
    setUG("");
    setStatus("");
  };

  const handleFilter = () => {
    table.filter({ usergroup_id: ug, status: status });
  };

  useEffect(() => {
    getUsergroup({});
  }, []);

  useEffect(() => {
    if (getUsergroupResult?.isSuccess) {
      const u: SelectOption[] = [
        {
          label: "Choose One",
          value: "",
          disabled: true,
        },
      ];

      getUsergroupResult?.data?.data?.forEach(
        (e: { name: string; id: string }) => {
          u.push({
            label: e?.name,
            value: e?.id,
          });
        }
      );

      setUsergroup(u);
    }
  }, [getUsergroupResult]);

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
              size="sm"
              label="Usergroup"
              className="capitalize"
              options={usergroup}
              value={ug}
              onChange={(e) => setUG(e?.target?.value)}
            />
            <Select
              size="sm"
              label="Status"
              className="capitalize"
              options={[
                { label: "Choose One", value: "", disabled: true },
                { label: "Active", value: "active" },
              ]}
              value={status}
              onChange={(e) => setStatus(e?.target?.value)}
            />
          </div>
        </div>
      </Dropdown>
    </div>
  );
};

export default TableFilter;
