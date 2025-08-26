import { Button, useEnigmaUI } from "@/components";
import type { UsergroupData } from "../type";
import DetailPermission from "../detail/permission";

interface TablePermissionProps {
  row: UsergroupData;
}
const TablePermission = ({row}: TablePermissionProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleOpen = () => {
    openModal({
      id: "detail-permission",
      content: (
        <DetailPermission
          data={row}
          onClose={() => {
            closeModal();
          }}
        />
      )
    })
  }


  return (
    <>
        <Button size="sm" variant="primary" onClick={handleOpen}>
            <span>Lihat Hak Akses</span>
        </Button>
    </>
  )
}

export default TablePermission;