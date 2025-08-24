import React from "react";

interface PageBodyProps {
  className?: string;
  children: React.ReactNode;
}

const PageBody: React.FC<PageBodyProps> = ({ className = "", children }) => {
  return (
    <div className={`p-6 flex items-center justify-between ${className}`}>
      {children}
    </div>
  );
};

export default PageBody;