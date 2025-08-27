import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useCompanies } from "@/services/companies/hooks";

import { PageBody, PageHeader } from "@/components/layout";
import type { CompanyData } from "../component/type";
import { Actions, DetailCompany, DetailOwnerUser, DetailDocument } from "../component/detail";

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();

  const {showCompanies, showCompaniesResult} = useCompanies();

  const [data, setData] = useState<CompanyData | undefined>(undefined);

  useEffect(() => {
    if (id) {
      showCompanies(id);
    }
  }, [id])

  useEffect(() => {
    if (showCompaniesResult?.isSuccess) {
      setData(showCompaniesResult?.data?.data)
    }
  }, [showCompaniesResult])

  return (
    <div className="max-h-screen overflow-auto">
        <PageHeader title="Detail Verifications">
          <Actions data={data} onRefresh={() => id && showCompanies(id)} />
        </PageHeader>
        <PageBody>
            <div className="card bg-base-100 card-border border-base-300 w-full pr-3 pl-3">
                <div className="grid md:grid-cols-2 md:gap-3 ">
                    <DetailCompany data={data} />
                    <DetailOwnerUser data={data} />
                </div>

                <DetailDocument data={data} />
            </div>
        </PageBody>
    </div>
  )
}

export default DetailPage;
