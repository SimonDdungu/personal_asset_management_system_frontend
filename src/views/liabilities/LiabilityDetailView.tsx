"use client"

import DownloadRecordAsPdfButton from "@/src/components/ui/buttons/DownloadRecordAsPdfButton";
import { useDeleteLiability, useGetLiability } from "@/src/hooks/liabilities/useLiabilities";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import { formatLiabilityCategory } from "@/src/util/liability/formatLiabilityCategory";
import LiabilityPaymentFormSection from "@/src/views/liabilities/components/LiabilityPaymentFormSection";
import LiabilityPaymentScheduleSection from "@/src/views/liabilities/components/LiabilityPaymentScheduleSection";
import RecordDetailView from "@/src/views/shared/RecordDetailView";

const LiabilityDetailView = ({ id }: { id: string }) => {
  const { data, isLoading, isFetching, isError } = useGetLiability(id);
  const deleteLiability = useDeleteLiability();
  const pdfSections = data ? [{
    title: "Liability details",
    fields: [
      { label: "Name", value: data.name },
      { label: "Category", value: formatLiabilityCategory(data.category) },
      { label: "Creditor", value: data.creditor },
      { label: "Original amount", value: `${data.currency} ${data.originalAmount.toLocaleString()}` },
      { label: "Outstanding amount", value: `${data.currency} ${data.outstandingAmount.toLocaleString()}` },
      { label: "Secured", value: data.secured ? "Yes" : "No" },
      { label: "Interest rate", value: data.interestRate == null ? "—" : `${data.interestRate}%` },
      { label: "Start date", value: data.startDate },
      { label: "Maturity date", value: data.maturityDate },
      { label: "Description", value: data.description ?? "—" },
      { label: "Created", value: data.createdAt ? formatDateTime(data.createdAt) : "—" },
      { label: "Updated", value: data.updatedAt ? formatDateTime(data.updatedAt) : "—" },
    ],
  }] : [];

  return (
    <RecordDetailView
      title="Liability"
      recordName={data?.name ?? "Liability"}
      basePath="/liabilities"
      editPath={`/liabilities/${id}/edit`}
      isLoading={isLoading}
      isFetching={isFetching}
      hasError={isError}
      isDeleting={deleteLiability.isPending}
      onDelete={() => deleteLiability.mutateAsync(id).then(() => undefined)}
      headerActions={<DownloadRecordAsPdfButton title={data?.name ?? "Liability"} sections={pdfSections} disabled={!data || isLoading || isFetching || isError}/>}
    >
      {isError ? (
        <p role="alert" className="text-sm text-red-600">Could not load this liability.</p>
      ) : (
        <dl className="grid gap-5 sm:grid-cols-2">
          <div><dt className="text-gray-500">Name</dt><dd>{data?.name ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Category</dt><dd>{data?.category ? formatLiabilityCategory(data.category) : "—"}</dd></div>
          <div><dt className="text-gray-500">Creditor</dt><dd>{data?.creditor ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Original amount</dt><dd>{data ? `${data.currency} ${data.originalAmount.toLocaleString()}` : "—"}</dd></div>
          <div><dt className="text-gray-500">Outstanding amount</dt><dd>{data ? `${data.currency} ${data.outstandingAmount.toLocaleString()}` : "—"}</dd></div>
          <div><dt className="text-gray-500">Secured</dt><dd>{data?.secured ? "Yes" : "No"}</dd></div>
          <div><dt className="text-gray-500">Interest rate</dt><dd>{data?.interestRate == null ? "—" : `${data.interestRate}%`}</dd></div>
          <div><dt className="text-gray-500">Start date</dt><dd>{data?.startDate ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Maturity date</dt><dd>{data?.maturityDate ?? "—"}</dd></div>
          <div className="sm:col-span-2"><dt className="text-gray-500">Description</dt><dd className="whitespace-pre-wrap">{data?.description ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Created</dt><dd>{data?.createdAt ? formatDateTime(data.createdAt) : "—"}</dd></div>
          <div><dt className="text-gray-500">Updated</dt><dd>{data?.updatedAt ? formatDateTime(data.updatedAt) : "—"}</dd></div>
        </dl>
      )}
      {!isError && data && (
        <LiabilityPaymentFormSection liabilityId={data.id} currency={data.currency} />
      )}
      {!isError && data && <LiabilityPaymentScheduleSection liabilityId={data.id} currency={data.currency} />}
    </RecordDetailView>
  );
};

export default LiabilityDetailView;
