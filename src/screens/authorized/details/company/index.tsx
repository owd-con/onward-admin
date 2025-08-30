import { Button, Drawer } from '@/components';
import { type FC, useEffect, useState } from 'react';
import { LuLuggage, LuMessageSquare, LuShieldCheck, LuShieldQuestion, LuShip, LuX } from 'react-icons/lu';

import { useCompanies } from '@/services/companies/hooks';
import { useNavigate } from 'react-router-dom';
import type { CarrierData } from '../../directory/carrier/component/type';

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const navigate = useNavigate();

  const { showCompanies, showCompaniesResult } = useCompanies();
  const [data, setData] = useState<CarrierData | any>(null);

  useEffect(() => {
    showCompanies(id);
  }, [id]);

  useEffect(() => {
    if (showCompaniesResult?.isSuccess) {
      setData(showCompaniesResult?.data?.data);
    }
  }, [showCompaniesResult]);

  if (!data) return null;

  return (
    <Drawer className="w-xl" open={true} onClose={onClose}>
      <div className="flex flex-col h-screen">
        <div className="flex-1 py-6 space-y-6 text-xs bg-base">
          {/* Header */}
          <div className="px-6 flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              {data.logo ? (
                <img src={data.logo} alt={data.name} className="w-14 h-14 rounded-full object-cover" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold text-lg uppercase">{data.name?.slice(0, 2)}</div>
              )}
              <div className="space-y-1">
                <div className="text-xl font-bold text-primary capitalize">{data.name}</div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="badge badge-ghost border border-base-300 badge-xs">{data.entities}</span>
                  <span className="badge badge-ghost border border-base-300 badge-xs">{data.industry}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 h-full self-center">
              {data.is_verified ? <LuShieldCheck className="w-10 h-10 text-primary" title="Verified" /> : <LuShieldQuestion className="w-10 h-10 text-gray-300" title="Unverified" />}
              {data.type === 'carrier' ? <LuShip className="w-10 h-10 text-info" title="carrier" /> : <LuLuggage className="w-10 h-10 text-info" title="shipper" />}
            </div>
          </div>

          {/* Action Bar */}
          <div className="bg-base-200 border-t border-b border-base-300 px-6 py-4 flex justify-start gap-2">
            <Button variant="secondary" size="sm" styleType="outline" onClick={onClose}>
              <LuX /> Close
            </Button>
            <Button
              variant="info"
              size="sm"
              styleType="outline"
              onClick={() => {
                onClose();
                navigate(`/inbox?user_id=${data?.owner_user?.id}`);
              }}
            >
              <LuMessageSquare /> Message
            </Button>
          </div>

          {/* Info Grid */}
          <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: 'Brand', value: data.brand },
              { label: 'Phone', value: data.phone },
              { label: 'Address', value: data.address },
              { label: 'Region', value: data.region?.alias_name },
              { label: 'Registered At', value: new Date(data.created_at).toLocaleString() },
              { label: 'Term Of Payments', value: data.terms_of_payment },
              { label: 'Verified At', value: data.verified_at ? new Date(data.verified_at).toLocaleString() : '-' },
              { label: 'Verified By', value: data.verified_by },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="font-light">{item.label}</div>
                <div className="font-semibold capitalize">{item.value || '-'}</div>
              </div>
            ))}
          </div>

          <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-primary font-semibold mb-2">Owner</div>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { label: 'Name', value: data.owner_user?.display_name },
                  { label: 'Email', value: data.owner_user?.email },
                  { label: 'Phone', value: data.owner_user?.phone || '-' },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="font-light">{item.label}</div>
                    <div className="font-semibold capitalize">{item.value || '-'}</div>
                  </div>
                ))}
              </div>
            </div>

            {data.type === 'carrier' && (
              <div>
                <div className="text-primary font-semibold mb-2">Service Types</div>
                <div className="flex flex-wrap gap-2">
                  {data.service_types?.map((s: { name: string }, i: number) => (
                    <span key={i} className="badge badge-outline text-xs">
                      {s.name}
                    </span>
                  ))}
                </div>

                <div className="text-primary font-semibold mb-2 mt-4">Operational Areas</div>
                <ul className="list-disc list-inside space-y-1">
                  {data.operational_areas?.map((a: { alias_name: string }, i: number) => (
                    <li key={i}>{a.alias_name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="bg-base-200 border-t border-b border-base-300 p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-primary font-semibold mb-2">Legal Information</div>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { label: 'SIUP/NIB No.', value: data.no_siup_nib },
                    { label: 'NPWP No.', value: data.no_npwp },
                    { label: 'PKP', value: data.is_pkp ? 'Yes' : 'No' },
                    { label: 'PPH23', value: data.is_pph23 ? 'Yes' : 'No' },
                    { label: 'SIUPJPT', value: data.is_siupjpt ? 'Yes' : 'No' },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="font-light">{item.label}</div>
                      <div className="font-semibold capitalize">{item.value || '-'}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-primary font-semibold mb-2">Legal Documents</div>
                <div className="grid grid-cols-1 gap-4">
                  {Object.entries(data.files || {}).map(([key, url]) => (
                    <div key={key} className="flex items-center justify-between hover:bg-base-200 border-b border-base-200">
                      <span className="uppercase">{key.replace(/_/g, ' ')}</span>
                      <a href={url as string} target="_blank" rel="noopener noreferrer" className="btn btn-xs btn-ghost">
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default DetailDrawer;
