import { Button } from '@/components';
import { useDrawerDetail } from '@/screens/authorized/details';
import type { RequestData } from '../type';
import { FaInfoCircle } from 'react-icons/fa';

interface TableActionsProps {
  row: RequestData; // Replace 'any' with a more specific type if available
}

const TableActions = ({ row }: TableActionsProps) => {
  const { show } = useDrawerDetail();

  return (
    <div>
      <Button onClick={() => show({ id: row.id, type: 'request' })} size="xs" shape="circle" styleType="ghost">
        <FaInfoCircle className="w-4 h-4"/>
      </Button>
    </div>
  );
};

export default TableActions;
