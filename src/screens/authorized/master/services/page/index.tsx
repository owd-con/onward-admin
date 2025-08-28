import { Button, useEnigmaUI } from '@/components';
import { PageBody, PageHeader } from '@/components/layout';
import useTable from '@/services/table/hooks';
import { CirclePlus } from 'lucide-react';
import { useMemo } from 'react';

import FormSection from '../component/form';
import createTableConfig from '../component/table.config';
import TableFilter from '../component/table.filter';

const ServicesPage = () => {
  const { openModal, closeModal } = useEnigmaUI();

  const tableConfig = useMemo(() => {
    return createTableConfig({
      onReload: () => {
        Table.boot();
      },
    });
  }, []);

  const Table = useTable('services', tableConfig);

  const handleOpen = () => {
    openModal({
      id: 'create-services',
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
      <PageHeader title="Services">
        <Table.Tools downloadable>
          <Button size="sm" variant="info" styleType="soft" className="hover:!text-white" onClick={handleOpen}>
            <CirclePlus size={18} />
            Create
          </Button>

          <TableFilter table={Table} />
        </Table.Tools>
      </PageHeader>

      <PageBody>
        <div className="card bg-base-100 card-border border-base-300 w-full h-full">
          <Table.Render />
          <Table.Pagination />
        </div>
      </PageBody>
    </div>
  );
};
export default ServicesPage;
