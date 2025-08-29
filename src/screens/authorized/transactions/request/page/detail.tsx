import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { FaBriefcaseMedical, FaFileAlt, FaRegCheckSquare, FaUserNurse } from "react-icons/fa";
import { useRequest } from "@/services/request/hooks";

import type { RequestData } from "../component/type";

import {PageHeader, PageBody} from "@/components/layout";
import InfoList from "../component/detail/info.list";
import { Divider } from "@/components";
import { dateFormat, currencyFormat } from "@/utils/common";

const getStatusBadge = (status: string) => {
  const normalized = status.toLowerCase();
  switch (normalized) {
    case "submitted":
      return "badge-info";
    case "offered":
      return "badge-warning";
    case "accepted":
      return "badge-success";
    default:
      return "badge-error";
  }
};

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();

  const {showRequest, showRequestResult} = useRequest();

  const [data, setData] = useState<RequestData | undefined>(undefined);

  useEffect(() => {
    if (id) {
      showRequest(id);
    }
  }, [id])

  useEffect(() => {
    if (showRequestResult?.isSuccess) {
      setData(showRequestResult?.data?.data)
    }
  }, [showRequestResult]);

  const categoryDetail = () => {
    let result = data?.type_category;

    if (data?.type_category_detail) {
      if (data?.type_category_detail?.humidity !== 0) {
        result = result + ' ' + data?.type_category_detail?.humidity + '%'
      }

      if (data?.type_category_detail?.temperature_regime !== 0) {
        result = result + ', Temperature Regime ' + data?.type_category_detail?.temperature_regime + ' ' + data?.type_category_detail?.temperature_controller
      }
    }

    return result;
  }

  return (
    <div className="max-h-screen">
      <PageHeader title="Detail Request" />

      <PageBody>
        <div className="grid md:grid-cols-3 gap-4 flex-1">
          <div className="card bg-base-100 card-border border-base-300 p-3 col-span-2">
            <div className="flex flex-wrap md:gap-3">
              <div className="flex-1">
                <InfoList title="Code" content={data?.code} />
                <InfoList title="Origin" content={data?.origin?.alias_name} />
                <InfoList title="Destination" content={data?.destination?.alias_name} />
                <InfoList title="Schedule At" content={dateFormat(data?.shipping_date, 'DD/MM/YYYY')} />
                <InfoList title="Service" content={data?.service?.alias_name} />

                <div className="flex flex-row gap-4">
                  {data?.associated_services?.is_certification && (
                    <div className="btn btn-sm btn-square rounded-full mb-2">
                      <FaFileAlt title="Certificate" size={15} />
                    </div>
                  )}

                  {data?.associated_services?.is_insurance && (
                    <div className="btn btn-sm btn-square rounded-full mb-2">
                      <FaBriefcaseMedical title="Insurance" size={20} />
                    </div>
                  )}

                  {data?.associated_services?.is_customs_clearance && (
                    <div className="btn btn-sm btn-square rounded-full mb-2">
                      <FaUserNurse title="Customs Clearance" size={20} />
                    </div>
                  )}

                  {data?.associated_services?.is_inspection_services && (
                    <div className="btn btn-sm btn-square rounded-full mb-2">
                      <FaRegCheckSquare title="Inspection Services" size={20} />
                    </div>
                  )}

                </div>
              </div>
              <div className="justify-items-center">
                <div className="justify-center pb-2">
                  <span className={`badge badge-sm uppercase ${getStatusBadge(data?.status ?? '')}`}>
                    {data?.status || "-"}
                  </span>
                </div>
                <div className="justify-center pb-2">
                  <span className={`badge badge-sm ${data?.total_offers == 0 ? 'badge-accent': 'badge-success'}`}>
                    {data?.total_offers ? `${data?.total_offers} Offers` : "No Offers"}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Divider placement="start" className="font-medium">Routes</Divider>
              {/* Timeline */}
              <ul className="steps steps-vertical text-xs ">
                {data?.routes?.map((i, key) => (
                  <li className={`step ${key %2 ? 'step-primary': 'step-info'}`} data-content="">
                    <div className="flex flex-col text-left">
                      <span className="font-semibold">{i?.area?.alias_name}</span>
                      <span>{i?.type}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Divider placement="start" className="font-medium">Request Summary</Divider>

              <div className="grid grid-cols-3 gap-4">
                <InfoList contentPosition="bottom" title="Product" content={data?.category?.name_en} />
                <InfoList contentPosition="bottom" title="Product Detail" contentClass="capitalize" content={categoryDetail()} />
                <InfoList contentPosition="bottom" title="Delivery Type" contentClass="capitalize" content={data?.delivery_type}/>
                {data?.freight_terms && (
                  <InfoList contentPosition="bottom" title="Freight Basis" contentClass="capitalize" content={`${data?.freight_terms?.code}`} />
                )}
                <InfoList contentPosition="bottom" title="Weight" content={`${data?.weight} Kg`}  />
                {(data?.volume && data?.volume > 0) && (
                  <InfoList contentPosition="bottom" title="Volume" content={`${currencyFormat(data?.volume)} cm³`}  />
                )}

                {(data?.container_quantity && data?.container_quantity > 0) && (
                  <InfoList contentPosition="bottom" title="Container Quantity" content={data?.container_quantity}  />
                )}

                {data?.associated_services?.inscurance_amount > 0 && (
                  <InfoList contentPosition="bottom" title="Insurance" contentClass="capitalize" content={currencyFormat(data?.associated_services?.inscurance_amount)} />
                )}

              </div>
            </div>

          </div>
          <div className="card bg-base-100 card-border border-base-300 p-3">
            Disini Maps

          </div>

        </div>



        {/* <div className="caxrd bg-base-100 card-border border-base-300 md:basis-2/2">
          <div className="flex flex-col p-3">
            <InfoList title="Code" content={data?.code} />
            <InfoList title="Origin" content={data?.code} />
            <InfoList title="Destination" content={data?.code} />

          </div>
        </div>
        <div className="caxrd bg-base-100 card-border border-base-300 w-full md:basis-1/2 mt-2">
          <span>Disini maps</span>
        </div> */}
      </PageBody>
    </div>
  );
};
export default DetailPage;
