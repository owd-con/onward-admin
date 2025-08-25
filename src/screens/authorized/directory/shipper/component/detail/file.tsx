import clsx from "clsx";

import pdf from '@/assets/pdf.png';
import xlsx from '@/assets/xlsx.png';

interface FilePorops {
  urlFile: string,
  title: string,
  subtitle?: string,
  size: string,
  className?: string,
}

const File = ({
  urlFile,
  title,
  subtitle,
  size = "md",
  className
}: FilePorops) => {
  const sizeClass = {
    xs: "w-60",
    sm: "w-72",
    md: "w-96",
    lg: "w-[28rem]",
    xl: "w-[32rem]",
  }[size];

  const classes = clsx(
    "card shadow-sm bg-base-100 border border-base-200",
    sizeClass,
    className,
  );

  return (
    <div className={classes}>
      <figure>
        <img
          src={`${urlFile?.includes('.pdf') ? pdf : urlFile?.includes('.xlsx') ? xlsx : urlFile}`}
          alt={title}
          className="h-45"
          onClick={() => {
            urlFile?.includes('.pdf') || urlFile?.includes('.xlsx') ? window.open(urlFile, '_blank') : undefined;
          }}
        />
      </figure>
      <div className="card-body items-center">
        <h2 className="card-title">{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  )
}

export default File;