import { type FC, useEffect, useState } from 'react';

import { useInvoicePayment } from '@/services/invoice_payment/hooks';
import { currencyFormat, dateFormat } from '@/utils/common';

type Props = {
  id: string;
};

export const PaymentBody : FC<Props> = ({ id }) => {
  const { getInvoicePayment, getInvoicePaymentResult } = useInvoicePayment();

  useEffect(() => {
    getInvoicePayment({receivable_id: id});
  }, [id]);


  const { isLoading, isError, data } = getInvoicePaymentResult;


  return (
    <div className="px-6 space-y-6">
      {isLoading && <div className="text-xs text-base-content/60">Loading payments...</div>}

      {!isLoading && !data?.data && <div className="text-info text-xs border border-info bg-info/10 px-4 py-3 rounded">No payments yet</div>}

      {!isLoading && !isError && data?.data?.length > 0 && <InvoicePaymentList payments={data.data} />}
    </div>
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


export const InvoicePaymentList = ({ payments }: { payments: any[] }) => {
  if (!payments?.length) {
    return <div className="text-sm text-neutral-500">No offers submitted yet.</div>;
  }

  const getNameFile = (v: string) => {
    const f = v?.split('/')

    return f[f?.length-1]
  }

  return (
    <div className="space-y-4">
      {payments.map((payment) => (
        <div key={payment.id} className="border border-base-300 rounded-xl p-4 shadow-sm bg-white flex flex-col gap-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <InfoItem label='Reference Number' value={payment?.reference_number} />
            <InfoItem label='Payment Type' value={payment?.payment_method} />
            <InfoItem label='Paid Date' value={dateFormat(payment?.paid_at, 'DD/MM/YYYY')} />
            <InfoItem label='Amount' value={currencyFormat(payment?.amount)} />

            <div>
              <div className="text-primary font-semibold mb-2">Documents</div>
              <div className="grid grid-cols-1 gap-4">
                {payment?.attachments?.map((a: any, key: number) => (
                  <div key={key} className="flex items-center justify-between border-b border-base-200">
                    <span className="uppercase">{getNameFile(a)}</span>
                    <a href={a as string} target="_blank" rel="noopener noreferrer" className="btn btn-xs btn-ghost">
                      Download
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};