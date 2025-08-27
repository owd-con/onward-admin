import React from 'react';
import { IoCloseCircle, IoCloudDownload, IoSearch } from 'react-icons/io5';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../services/store';
import { Button } from '../button';
import { Input } from '../input';
import { Loading } from '../loading';

interface TableToolProps {
  name: string;
  onSearch?: (text: string) => void;
  children?: React.ReactNode;
  downloadable?: boolean;
  onDownload?: () => void;
}

const TableTool: React.FC<TableToolProps> = ({ name, onSearch, children, downloadable = false, onDownload }) => {
  const { textSearch, loading } = useSelector((state: RootState) => state?.table?.data[name]) ?? {};

  const [searchTerm, setSearchTerm] = React.useState('');

  React.useEffect(() => {
    if (textSearch === '') return;
    setSearchTerm(textSearch);
  }, [textSearch]);

  React.useEffect(() => {
    if (textSearch === searchTerm) return;

    const delayDebounceFn = setTimeout(() => {
      onSearch?.(searchTerm);
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="ml-auto flex place-items-center gap-3">
      <Input
        size="xs"
        placeholder="Search ..."
        onChange={(e) => setSearchTerm(e.target.value)}
        value={searchTerm}
        suffix={
          loading ? (
            <Loading variant="dots" size="xs" />
          ) : searchTerm ? (
            <IoCloseCircle
              className="text-base-content/60 cursor-pointer hover:text-error"
              onClick={(e) => {
                e.stopPropagation();
                setSearchTerm('');
                onSearch?.('');
              }}
            />
          ) : (
            <IoSearch className="text-base-content/60" />
          )
        }
        className="input input-default input-sm h-8 !min-w-52"
      />
      {children && <div className="flex-1 flex gap-3">{children}</div>}
      {downloadable && (
        <Button onClick={onDownload} size="sm" variant="accent" className="text-base-100">
          <IoCloudDownload />
        </Button>
      )}
    </div>
  );
};

export default TableTool;
