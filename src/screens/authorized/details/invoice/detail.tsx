import { statusBadge } from '@/components/utils'; // adjust import path
import { currencyFormat, dateFormat } from '@/utils/common';
import React from 'react';

import { FaFileInvoiceDollar } from 'react-icons/fa';


export interface ReceivableDetail {
  id: string;
  company?: any;

  orders?: any;
  code: string;

  schedule_date: string;
  terms_of_payment: number;
  due_date: string;
  emails: string[];
  billing_address: string;

  total_charges: number;
  total_paid: number;

  document_status: string;
  payment_status: string;
  note: string;

  created_at: string;
  created_by?: string;
  updated_at: string;
  updated_by?: string;
}


export const InvoiceDetailHeader = ({ data }: { data: ReceivableDetail }) => {
  return (
    <div className="px-6 flex items-start justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold text-lg uppercase">{data.code?.slice(0, 3)}</div>
        </div>
        <div className="space-y-1">
          <div className="text-xl font-bold text-primary">{data.code}</div>
          <div className="flex flex-wrap gap-2 text-xs">
            {statusBadge(data.document_status)}
            {statusBadge(data.payment_status)}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 h-full self-center">
        <FaFileInvoiceDollar  className='w-10 h-10'/>
      </div>
    </div>
  );
};

export const InvoiceDetailBody = ({ data }: { data: ReceivableDetail }) => {
  return (
    <div className="space-y-6 ">
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {[

            { label: 'Bill To', value: data?.company?.name },
            { label: 'Order', value: data?.orders?.code },
            { label: 'Invoice Date', value: dateFormat(data?.schedule_date, 'DD/MM/YYYY') },
            { label: 'Due Date', value: dateFormat(data?.due_date, 'DD/MM/YYYY') },
            { label: 'Bill Address', value: data.billing_address },
            { label: 'Emails', value: data?.emails?.[0] },
            { label: 'Total Charges', value: currencyFormat(data?.total_charges) },
            { label: 'Total Charges', value: currencyFormat(data?.total_charges) },
            { label: 'Remaining Amount', value: currencyFormat(data?.total_charges - data?.total_paid) },
        ].map((item, idx) => (
            <div key={idx}>
              <div className="font-light">{item.label}</div>
                <div className="font-semibold capitalize">{item.value || '-'}</div>
            </div>
        ))}

        <Section title="Notes">
            <div className="p-4 border rounded bg-base-100 border-base-300 text-xs text-base-content/80">{data.note || '-'}</div>
        </Section>
      </div>

    </div>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <div className="text-primary font-semibold mb-2">{title}</div>
    <div className="space-y-2">{children}</div>
  </div>
);
