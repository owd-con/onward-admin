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

        <div className="grid md:grid-cols-2 md:gap-2 justify-items-center">
            {data?.files?.ktp_sim && (
                <File size="xs" urlFile={data?.files?.ktp_sim} title="KTP/SIM"  className="mb-3"/>
            )}

            {data?.files?.npwp && (
                <File size="xs" urlFile={data?.files?.npwp} title="NPWP" subtitle={data?.no_npwp} className="mb-3"/>
            )}
        </div>
    </div>
  )
}