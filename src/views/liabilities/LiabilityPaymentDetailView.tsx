"use client"

import { useDeleteLiabilityPayment, useGetLiabilityPayment } from "@/src/hooks/liabilities/useLiabilities";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import RecordDetailView from "@/src/views/shared/RecordDetailView";

const LiabilityPaymentDetailView = ({ id }: { id: string }) => {
  const { data, isLoading, isFetching, isError } = useGetLiabilityPayment(id);
  const deletePayment = useDeleteLiabilityPayment();

  return (
    <RecordDetailView
      title="Liability Payment"
      recordName={data?.reference ?? "Payment"}
      basePath="/liabilities/payments"
      isLoading={isLoading}
      isFetching={isFetching}
      hasError={isError}
      isDeleting={deletePayment.isPending}
      onDelete={() => deletePayment.mutateAsync(id).then(() => undefined)}
    >
      {isError ? (
        <p role="alert" className="text-sm text-red-600">Could not load this payment.</p>
      ) : (
        <dl className="grid gap-5 sm:grid-cols-2">
          <div><dt className="text-gray-500">Payment date</dt><dd>{data?.paymentDate ? formatDateTime(data.paymentDate) : "—"}</dd></div>
          <div><dt className="text-gray-500">Amount paid</dt><dd>{data?.amountPaid.toLocaleString() ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Liability ID</dt><dd>{data?.liabilityId ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Schedule ID</dt><dd>{data?.paymentScheduleId ?? "—"}</dd></div>
          <div className="sm:col-span-2"><dt className="text-gray-500">Reference</dt><dd>{data?.reference ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Created</dt><dd>{data?.createdAt ? formatDateTime(data.createdAt) : "—"}</dd></div>
        </dl>
      )}
    </RecordDetailView>
  );
};

export default LiabilityPaymentDetailView;
