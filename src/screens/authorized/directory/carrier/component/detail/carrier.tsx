import { Divider } from "@/components";

import InfoList from "./info.list";

interface DetailCarrierProps {
  data: any;
}

export const DetailCarrier = ({
  data,
}: DetailCarrierProps) => {
  return (
    <div>
        <Divider placement="start" className="font-medium">Informasi Carrier</Divider>
        <InfoList title="Name" content={data?.name} />
        <InfoList title="Brand" content={data?.brand || '-'} />
        <InfoList title="Entities" content={data?.entities ? `Badan Usaha ${data?.entities}` : '-'} />
        <InfoList title="Industry" content={data?.industry || '-'} />
        <InfoList title="Phone" content={data?.phone || '-'} />
        <InfoList title="Address" content={
            <>
                <span>{data?.address}</span>
                <p className="font-normal text-xs">{data?.region?.alias_name || '-'}</p>
            </>
        } />
        <InfoList title="Terms Of Payment" content={data?.terms_of_payment ? `${data?.terms_of_payment} Hari` : '-'} />
        <InfoList title="Service Type" content={
            <>
                {data?.service_types ?  data?.service_types?.map((i: any) =>
                    <p className="font-normal leading-6" key={i.id}>* {i?.name}</p>
                ): '-'}
            </>
        } />
        <InfoList title="Operational Area" content={
            <>

                {data?.operational_areas ? data?.operational_areas?.map((i: any) =>
                    <p className="font-normal leading-6" key={i.id}>* {i?.alias_name}</p>
                ): '-'}
            </>
        } />

    </div>
  )
}