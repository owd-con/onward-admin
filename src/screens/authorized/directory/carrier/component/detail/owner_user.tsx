import { Divider } from "@/components";
import { dateFormat } from "@/utils/common";

import InfoList from "./info.list";

interface DetailOwnerUserProps {
  data: any;
}

export const DetailOwnerUser = ({
  data,
}: DetailOwnerUserProps) => {
  return (
    <div>
      <Divider placement="start" className="font-medium">Informasi Owner</Divider>
      <InfoList title="First Name" content={data?.owner_user?.first_name ||'-'}  />
      <InfoList title="Last Name" content={data?.owner_user?.last_name ||'-'}  />
      <InfoList title="Email" content={data?.owner_user?.email ||'-'}  />
      <InfoList title="Username" content={data?.owner_user?.username ||'-'}  />
      {data?.is_verified && (
        <>
          <InfoList title="Verified By" content={data?.verified_by} />
          <InfoList title="Verified At" content={dateFormat(data?.verified_at)} />
        </>
      )}
    </div>
  )
}