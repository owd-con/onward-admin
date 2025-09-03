import { Button, Tooltip } from '@/components';
import { modaIcon, statusBadge } from '@/components/utils'; // adjust import path
import { dateFormat } from '@/utils/common';
import clsx from 'clsx';
import React from 'react';
import { FaBiohazard, FaBox, FaExpand, FaRegSnowflake, FaTint } from 'react-icons/fa';

export interface OrderDetail {
  id: string;
  company: Company;
  reff_id: string;
  customer: Customer;
  vendor: any;
  code: string;
  delivery_type: string;
  rate_id: string;
  request_id: string;
  request_offer_id: string;
  service: Service;
  freight_terms_id: string;
  category: Category;
  freight_terms: FreightTerms | null;
  type_category: 'hazardous' | 'perishable' | 'oversized' | string;
  type_category_detail: TypeCategoryDetail;
  origin: Area;
  origin_port: any;
  destination_port: any;
  destination: Area;
  shipping_date: string;
  eta_date: string;
  weight: number;
  volume: number;
  quantity_of_truck: number;
  quantity_of_container: number;
  total_charges: number;
  associated_services: AssociatedServices;
  document_status: string;
  invoice_status: string;
  payable_status: string;
  received_by: string;
  note: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  delivered_at: string;
  by_units: boolean;
  items: OrderItem[];
  routes: OrderRoute[];
}

export interface Company {
  id: string;
  owner_user: User;
  service_types: any;
  type: string;
  name: string;
  brand: string;
  entities: string;
  phone: string;
  terms_of_payment: number;
  files: any;
  logo: string;
  account_number: string;
  account_name: string;
  bank_name: string;
  created_at: string;
  updated_at: string;
  verified_at: string;
  is_owner: boolean;
  is_pkp: boolean;
  is_siupjpt: boolean;
  is_pph23: boolean;
  is_verified: boolean;
}

export interface User {
  id: string;
  usergroup_id: string | null;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  display_name: string;
  phone: string;
  status: string;
  is_verified: boolean;
  social_id: string;
  created_at: string;
  updated_at: string;
  last_login_at: string;
  last_activity_at: string;
  is_deleted: boolean;
}

export interface Customer {
  id: string;
  company_id: string;
  partner_id: string;
  name: string;
  contact_person: string;
  email: string;
  phone: string;
  address: string;
  finance_name: string;
  finance_emails: string[] | null;
  finance_address: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  parent_id: string;
  name: string;
  level: 'service' | 'type' | 'variant';
  mode: 'AIR' | 'ROAD' | 'SEA' | string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
  alias_name: string;
  parent: Service | null;
}

export interface Category {
  id: string;
  parent_id: string;
  hs_code: string;
  name_id: string;
  name_en: string;
  hs_level: string;
  is_deleted: boolean;
  parent: Category | null;
}

export interface TypeCategoryDetail {
  imo_class?: string;
  un_number?: number;
  files?: any;
  temperature_regime?: number;
  temperature_controller?: string;
  humidity?: number;
  dimensions_width?: number;
  dimensions_height?: number;
  dimensions_length?: number;
  unit_dimension?: string;
}

export interface Area {
  id: string;
  parent_id: string;
  code: string;
  name: string;
  type: string;
  subtype: string;
  administrative_area: AdministrativeArea;
  postal_code: string;
  latitude: number;
  longitude: number;
  location: any;
  alias_name: string;
}

export interface AdministrativeArea {
  country_id: string;
  country: string;
  province_id: string;
  province: string;
  regency_id: string;
  regency: string;
}

export interface AssociatedServices {
  is_insurance: boolean;
  is_customs_clearance: boolean;
  is_certification: boolean;
  is_inspection_services: boolean;
  inscurance_amount: number;
}

export interface OrderItem {
  id: string;
  order_id: string;
  length: number;
  width: number;
  height: number;
  unit_dimension: string;
  volume: number;
  quantity: number;
  weight: number;
  unit_weight: string;
}

export interface OrderRoute {
  id: string;
  order_id: string;
  type: string;
  area: Area;
  actual_arrived: string;
  actual_departed: string;
  status: string;
  received_by: string;
  disputed_note: string;
}

export interface FreightTerms {
  id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
}

export const OrderDetailHeader = ({ data }: { data: OrderDetail }) => {
  return (
    <div className="px-6 flex items-start justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">{modaIcon(data.service?.mode)}</div>
        <div className="space-y-1">
          <div className="text-xl font-bold text-primary">{data.code}</div>
          <div className="flex flex-wrap gap-2 text-xs">
            {data.service?.alias_name && <span className="badge badge-ghost border border-base-300 badge-xs">{data.service.alias_name}</span>}
            {data.delivery_type && <span className="badge badge-ghost border border-base-300 badge-xs">{data.delivery_type}</span>}
            {statusBadge(data.document_status)}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 h-full self-center">
        <div className="flex items-center gap-x-2 text-xs font-normal tracking-wide capitalize">
          <Tooltip label={<div className="flex flex-col gap-0.5 p-2">{data?.category?.name_en}</div>} size="sm" className="text-xs w-50" position="left">
            <Button variant="default" size="md" shape="circle">
              {data?.category?.hs_code}
            </Button>
          </Tooltip>

          <Tooltip
            label={
              <div className="flex flex-col gap-0.5 p-2">
                <p>{data?.type_category}</p>
                {data?.type_category === 'hazardous' && (
                  <>
                    <div>IMO: {data?.type_category_detail?.imo_class || '-'}</div>
                    <div>UN: {data?.type_category_detail?.un_number?.toString() || '-'}</div>
                  </>
                )}

                {data?.type_category === 'perishable' && (
                  <>
                    <div>Temp: {data?.type_category_detail?.temperature_regime ?? '-'} °C</div>
                    <div>Humidity: {data?.type_category_detail?.humidity ?? '-'} %</div>
                  </>
                )}

                {data?.type_category === 'oversized' && (
                  <>
                    <div>H: {data?.type_category_detail?.dimensions_height ?? '-'} m</div>
                    <div>L: {data?.type_category_detail?.dimensions_length ?? '-'} m</div>
                    <div>W: {data?.type_category_detail?.dimensions_width ?? '-'} m</div>
                  </>
                )}
              </div>
            }
            size="sm"
            className="text-xs w-50"
            position="left"
          >
            <Button variant="default" size="md" shape="circle" className="">
              {data?.type_category === 'hazardous' && <FaBiohazard className="text-error w-5 h-5" />}
              {data?.type_category === 'perishable' && <FaRegSnowflake className="text-info/50 w-5 h-5" />}
              {data?.type_category === 'oversized' && <FaExpand className="text-accent w-5 h-5" />}
              {data?.type_category === 'liquid' && <FaTint className="text-info w-5 h-5" />}
            </Button>
          </Tooltip>

          <Tooltip
            label={
              <div className="p-2">
                <div>Weight: {data?.weight ?? '-'} Kg</div>
                <div>Volume: {data?.volume ?? '-'} m2</div>
              </div>
            }
            size="sm"
            className="text-xs w-50"
            position="left"
          >
            <Button variant="default" size="md" shape="circle">
              <FaBox className="text-base w-5 h-5" />
            </Button>
          </Tooltip>

          <div className="flex flex-col gap-0.5 text-base-content/60"></div>
        </div>
      </div>
    </div>
  );
};

export const OrderDetailBody = ({ data }: { data: OrderDetail }) => {
  return (
    <div className="space-y-6 ">
      <div className="px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Section title="Shipper">
            <InfoItem label="Company" value={data.company?.name} />
            <InfoItem label="Phone" value={data.company?.phone} />
            <InfoItem label="Owner" value={data.company?.owner_user?.display_name} />
            <InfoItem label="Email" value={data.company?.owner_user?.email} />
          </Section>

          <Section title={'Carrier'}>
            <InfoItem label="Company" value={data.vendor?.name} />
            <InfoItem label="Phone" value={data.vendor?.phone} />
            <InfoItem label="Owner" value={data.vendor?.owner_user?.display_name} />
            <InfoItem label="Email" value={data.vendor?.owner_user?.email} />
          </Section>
        </div>
      </div>

      {/* Shipment Information */}
      <div className="p-6 bg-base-200 border-t border-b border-base-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
          <InfoItem label="Origin" value={data.origin?.alias_name} />
          <InfoItem label="Destination" value={data.destination?.alias_name} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 border-t pt-4 border-base-300 gap-6 mb-4">
          <InfoItem label="Delivery Type" value={data.delivery_type} />
          <InfoItem label="Service" value={data.service?.name} />
          <InfoItem label="Mode" value={data.service?.mode} />
          <InfoItem label="Freight Terms" value={data.freight_terms?.description} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
          <InfoItem label="Shipping Date" value={dateFormat(data.shipping_date, 'DD/MM/YYYY')} />
          <InfoItem label="Insurance" value={data.associated_services?.is_insurance ? 'Yes' : 'No'} />
          <InfoItem label="Certification" value={data.associated_services?.is_certification ? 'Yes' : 'No'} />
          <InfoItem label="Inspection" value={data.associated_services?.is_inspection_services ? 'Yes' : 'No'} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <InfoItem label="Total Volume" value={data.volume?.toString()} />
          <InfoItem label="Total Weight" value={data.weight?.toString()} />
          {data.service?.mode === 'ROAD' && data.service.alias_name === 'FTL' && <InfoItem label="Quantity of Truck" value={data.quantity_of_truck?.toString()} />}
          {data.service?.mode === 'SEA' && data.service.alias_name === 'FCL' && <InfoItem label="Quantity of Container" value={data.quantity_of_container?.toString()} />}
        </div>
      </div>

      {/* Cargo Info and Notes */}
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section title="Cargo Information">
          {data.category?.hs_code && <InfoItem label="HS Code" value={data.category.hs_code} />}
          {data.category?.name_en && <InfoItem label="HS Category" value={data.category.name_en} />}
          <InfoItem label="Category" value={data.type_category} />

          {data.type_category === 'hazardous' && (
            <>
              <InfoItem label="IMO Class" value={data.type_category_detail?.imo_class || '-'} />
              <InfoItem label="UN Number" value={data.type_category_detail?.un_number?.toString() || '-'} />
            </>
          )}

          {data.type_category === 'perishable' && (
            <>
              <InfoItem label="Temperature Regime" value={`${data.type_category_detail?.temperature_regime ?? '-'} °C`} />
              <InfoItem label="Humidity" value={`${data.type_category_detail?.humidity ?? '-'} %`} />
            </>
          )}

          {data.type_category === 'oversized' && (
            <>
              <InfoItem label="Height" value={`${data.type_category_detail?.dimensions_height ?? '-'} m`} />
              <InfoItem label="Length" value={`${data.type_category_detail?.dimensions_length ?? '-'} m`} />
              <InfoItem label="Width" value={`${data.type_category_detail?.dimensions_width ?? '-'} m`} />
            </>
          )}
        </Section>

        <Section title="Notes">
          <div className="p-4 border rounded bg-base-100 border-base-300 text-xs text-base-content/80">{data.note || '-'}</div>
        </Section>
      </div>
    </div>
  );
};

interface StatusTimelineProps {
  documentStatus: 'new' | 'on_pickup' | 'on_delivery' | 'delivered' | 'disputed';
}

const steps: Array<'new' | 'on_pickup' | 'on_delivery' | 'delivered'> = ['new', 'on_pickup', 'on_delivery', 'delivered'];

const labelMap: Record<string, string> = {
  new: 'New',
  on_pickup: 'On Pickup',
  on_delivery: 'On Delivery',
  delivered: 'Delivered',
};

export const StatusTimeline: React.FC<StatusTimelineProps> = ({ documentStatus }) => {
  const currentIndex = documentStatus === 'disputed' ? steps.indexOf('on_delivery') : steps.indexOf(documentStatus);

  return (
    <ul className="w-full grid grid-cols-4 gap-0 timeline timeline-horizontal timeline-compact">
      {steps.map((step, i) => {
        const isActive = i <= currentIndex;
        const isDisputedLine = documentStatus === 'disputed' && step === 'delivered';

        return (
          <li key={step}>
            <hr className={clsx(isDisputedLine ? 'bg-error' : isActive ? 'bg-primary' : 'bg-base-300')} />

            <div
              className={clsx(
                'timeline-middle timeline-box h-5 text-[10px] p-2 !pt-0.5',
                isDisputedLine ? 'bg-error text-error-content' : isActive ? 'bg-primary text-primary-content' : 'bg-base-300 text-base-content/40',
              )}
            >
              <div className="flex items-center justify-center gap-1">{documentStatus === 'disputed' ? 'Disputed' : labelMap[step]}</div>
            </div>

            {/* Bottom line */}
            <hr className={clsx(isDisputedLine ? 'bg-error' : isActive ? 'bg-primary' : 'bg-base-300')} />
          </li>
        );
      })}
    </ul>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <div className="text-primary font-semibold mb-2">{title}</div>
    <div className="space-y-2">{children}</div>
  </div>
);

const InfoItem = ({ label, value }: { label: string; value: string | number | undefined }) => (
  <div>
    <div className="font-light">{label}</div>
    <div className="font-semibold capitalize">{value || '-'} </div>
  </div>
);
