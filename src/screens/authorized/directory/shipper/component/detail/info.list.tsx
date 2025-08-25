interface InfoListProps {
  title: string;
  content: any;
}

const InfoList = ({
  title,
  content,
}: InfoListProps) => {
  return (
    <div className="flex mb-3 border-b border-base-200 text-sm items-center">
        <div className="w-35">{title}</div>
        <div className="w-5">:</div>
        <div className="flex-1 text-uppercase font-semibold">
          {content}
        </div>
    </div>
  )
}

export default InfoList;