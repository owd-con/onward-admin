import { useState } from "react";

import { Button } from "@/components";
import { FaExclamationCircle } from "react-icons/fa";

interface TableActionsProps {
  row: any; // Replace 'any' with a more specific type if available
}

const TableActions = ({ row }: TableActionsProps) => {
  const [showToast, setShowToast] = useState(false);

  const copyLink = (v: string) => {
    navigator.clipboard.writeText(v);

    setShowToast(true);

    window.setTimeout(() => {
        setShowToast(false);
    }, 2000);
  }

  return (
    <div>
      <Button size="sm" onClick={() => copyLink(row?.metadata?.url)}  styleType="ghost">
        <FaExclamationCircle className="h-4 w-4"/>
        <span>Copy Link</span>
      </Button>

      {showToast &&(
        <div className="fixed top-4 right-4 z-50">
          <div className="alert alert-success shadow-lg">
            <span>Copied!</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TableActions;
