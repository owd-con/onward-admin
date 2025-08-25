import { Divider } from "@/components";
import File from "./file";

interface DetailDocumentProps {
  data: any;
}

export const DetailDocument = ({
  data,
}: DetailDocumentProps) => {
  if (!data?.files) {
    return null;
  }

  return (
    <div>
        <Divider placement="start" className="font-medium">Informasi Dokumen</Divider>

        <div className="grid md:grid-cols-4 md:gap-4 justify-items-center">
          {data?.files?.ktp_sim && (
            <File size="xs" urlFile={data?.files?.ktp_sim} title="KTP/SIM" className="mb-3"/>
          )}

          {data?.files?.npwp && (
            <File size="xs" urlFile={data?.files?.npwp} title="NPWP" className="mb-3" subtitle={data?.no_npwp}/>
          )}

          {data?.files?.siup_nib && (
            <File size="xs" urlFile={data?.files?.siup_nib} title="NPWP" className="mb-3" subtitle={data?.no_siup_nib}/>
          )}

          {data?.files?.pkp && (
            <File size="xs" urlFile={data?.files?.pkp} title="PKP" className="mb-3"/>
          )}

          {data?.files?.siupjpt && (
            <File size="xs" urlFile={data?.files?.siupjpt} title="SIUPJPT" className="mb-3"/>
          )}

          {data?.files?.sket23 && (
            <File size="xs" urlFile={data?.files?.sket23} title="SKET23" className="mb-3"/>
          )}

          {data?.files?.power_of_attorney && (
            <File size="xs" urlFile={data?.files?.power_of_attorney} title="SURAT KUASA" className="mb-3"/>
          )}
        </div>
    </div>
  )
}