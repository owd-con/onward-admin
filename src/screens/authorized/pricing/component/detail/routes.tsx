import { Modal } from "@/components";
import type { PricingData } from "../type";
import { usePricing } from "@/services/pricing/hooks";
import { useEffect } from "react";

interface DetailRoutesProps {
  data?: PricingData;
  onClose: () => void;
}

const DetailRoutes = ({data, onClose} :DetailRoutesProps) => {
  const { showPricing, showPricingResult} = usePricing();


  useEffect(() => {
    if (data) {
      showPricing(data?.id);
    }
  }, [data])


  return (
    <Modal.Wrapper
      open
      onClose={() => onClose()}
      className="lg:!max-w-2xl max-w-full"
    >
      <Modal.Header>
        <span className="relative before:h-1 before:w-15 before:!bg-error before:absolute before:-bottom-2">
          Detail Routes
        </span>
      </Modal.Header>
      <Modal.Body>
        <table className="table table-pin-rows table-pin-cols min-w-full table-lg">
          <thead>
            <tr>
              <th className="text-left">No</th>
              <th className="text-left">Area</th>
            </tr>
          </thead>
          <tbody>
            {showPricingResult?.data?.data?.routes?.map((m: any, key: number) => (
              <tr>
                <td className="font-medium text-sm capitalize py-2">{key+1}</td>
                <td className="font-medium text-sm capitalize py-2">{m?.area?.type !== 'region' && m?.area?.type !== 'place' ? m?.area?.name : m?.area?.alias_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal.Body>
    </Modal.Wrapper>
  )
}

export default DetailRoutes;