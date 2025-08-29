import { Button, Dropdown, useEnigmaUI } from '@/components';
import { useDrawerDetail } from '@/screens/authorized/details';
import { MdMoreVert } from 'react-icons/md';
import DeleteForm from '../delete';
import type { RequestData } from '../type';

interface TableActionsProps {
  row: RequestData; // Replace 'any' with a more specific type if available
  reload?: () => void;
}

const TableActions = ({ row, reload }: TableActionsProps) => {
  const { openModal, closeModal } = useEnigmaUI();
  const { show } = useDrawerDetail();

  const handleReopen = () => {
    openModal({
      id: 'reopen-request',
      content: (
        <DeleteForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  const handleClose = () => {
    openModal({
      id: 'close-request',
      content: (
        <DeleteForm
          data={row}
          onClose={() => {
            closeModal();
            reload?.();
          }}
        />
      ),
    });
  };

  return (
    <div>
      <Dropdown
        position="end"
        trigger={
          <Button size="sm" shape="circle" styleType="ghost">
            <MdMoreVert />
          </Button>
        }
        className=""
      >
        <div className="w-40 !text-xs">
          <Dropdown.Item className="text-xs capitalize font-normal" onSelect={() => show({ id: row.id, type: 'request' })}>
            Detail
          </Dropdown.Item>
          {row?.status === 'closed' && (
            <Dropdown.Item
              className="text-xs capitalize font-normal text-success
              "
              onSelect={handleReopen}
            >
              Reopen
            </Dropdown.Item>
          )}

          {row?.status !== 'closed' && (
            <Dropdown.Item className="text-xs capitalize font-normal text-error" onSelect={handleClose}>
              Close
            </Dropdown.Item>
          )}
        </div>
      </Dropdown>
    </div>
  );
};

export default TableActions;
