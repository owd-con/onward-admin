import React from "react";

interface PageHeaderProps {
  className?: string;
  title?: string;
  children?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title = "", className = "", children }) => {
  return (
    <div className={`bg-base-100 border-b border-base-300 p-6 flex justify-between ${className}`}>
      <h1 className="text-xl leading-8">{title}</h1>
      {children}
    </div>
  );
};

export default PageHeader;