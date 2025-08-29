import { useMemo } from 'react';

import { Button, useEnigmaUI } from '@/components';
import { PageBody, PageHeader } from '@/components/layout';
import useTable from '@/services/table/hooks';
import { CirclePlus } from 'lucide-react';

import { useDrawerDetail } from '@/screens/authorized/details';

import FormSection from '../component/form';
import createTableConfig from '../component/table/config';

const ShipperPage = () => {
  const { openModal, closeModal } = useEnigmaUI();
  const { show } = useDrawerDetail();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onClick: (v) => {
        const value = v as { id: string };
        show({ id: value?.id, type: 'company' });
      },
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

  const Table = useTable('shipper', tableConfig);

  const handleOpen = () => {
    openModal({
      id: 'create-shipper',
      content: (
        <FormSection
          onClose={() => {
            closeModal();
            Table.boot();
          }}
        />
      ),
    });
  };

  return (
    <div className="max-h-screen">
      <PageHeader title="Shipper">
        <Table.Tools downloadable>
          <Button size="sm" variant="info" styleType="soft" className="hover:!text-white" onClick={handleOpen}>
            <CirclePlus size={18} />
            Create
          </Button>
        </Table.Tools>
      </PageHeader>

      <PageBody>
        <div className="card bg-base-100 card-border border-base-300 w-full">
          <Table.Render />
          <Table.Pagination />
        </div>
      </PageBody>
    </div>
  );
};
export default ShipperPage;
