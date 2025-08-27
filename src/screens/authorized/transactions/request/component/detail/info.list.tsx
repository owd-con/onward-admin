import clsx from "clsx";

interface InfoListProps {
  title: string;
  content: any;
  className?: string;
  titleClass?: string;
  contentClass?: string;
  contentPosition?: string;
}

const InfoList = ({
  title,
  content,
  className,
  titleClass,
  contentClass,
  contentPosition = "right",
}: InfoListProps) => {
  const cn = clsx(
    "flex mb-3 ",
    contentPosition == "right" ? 'items-center text-sm border-b border-base-200': '',
    contentPosition == "bottom" ? 'flex-col text-xs': '',
    className
  );

  const ct = clsx(
    contentPosition == 'bottom' ? 'font-semibold': 'w-35',
    titleClass
  );

  const cs = clsx(
    "flex-1 text-uppercase",
    contentPosition == 'right' ? 'font-semibold': '',
    contentClass
  );

  return (
    <div className={cn}>
        <div className={ct}>{title}</div>
        <div className={cs}>
          {content}
        </div>
    </div>
  )
}

export default InfoList;