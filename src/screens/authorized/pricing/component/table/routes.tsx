import { Button, useEnigmaUI } from "@/components";
import type { PricingData } from "../type";
import DetailRoutes from "../detail/routes";

interface TableRouteProps {
  row: PricingData;
}
const TableRoute = ({row}: TableRouteProps) => {
  const { openModal, closeModal } = useEnigmaUI();

  const handleOpen = () => {
    openModal({
      id: "detail-routes",
      content: (
        <DetailRoutes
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
      <Button size="sm" variant="default" onClick={handleOpen}>
        <span>Lihat Routes</span>
      </Button>
    </>
  )
}

export default TableRoute;