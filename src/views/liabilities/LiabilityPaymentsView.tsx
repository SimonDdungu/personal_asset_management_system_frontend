"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import NumberSearchInput from "@/src/components/ui/input/NumberSearchInput";
import TextSearchInput from "@/src/components/ui/input/TextSearchInput";
import { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { useGetLiabilityPayments } from "@/src/hooks/liabilities/useLiabilities";
import { LiabilityPaymentSearchFilter } from "@/src/interfaces/liability/liabilitySearchFilters";
import { LiabilityPaymentSearchResponse } from "@/src/interfaces/liability/liabilityTypes";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import RecordListView from "@/src/views/shared/RecordListView";
import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import api from "@/src/lib/api";
import { downloadPaginatedExcel } from "@/src/util/excel/downloadPaginatedExcel";
import { Search } from "lucide-react";
import { useState } from "react";

type PaymentFilters = LiabilityPaymentSearchFilter & PaginationFilters;

const columns: LegacyColumnDef<LiabilityPaymentSearchResponse>[] = [
  { accessorKey: "paymentDate", header: "Payment date", cell: ({ row }) => formatDateTime(row.original.paymentDate) },
  { accessorKey: "amountPaid", header: "Amount paid", cell: ({ row }) => row.original.amountPaid.toLocaleString() },
  { accessorKey: "reference", header: "Reference", cell: ({ row }) => row.original.reference ?? "—" },
  { accessorKey: "liabilityId", header: "Liability ID" },
  { accessorKey: "paymentScheduleId", header: "Schedule ID", cell: ({ row }) => row.original.paymentScheduleId ?? "—" },
];

const LiabilityPaymentsView = () => {
  const [draft, setDraft] = useState<LiabilityPaymentSearchFilter>({});
  const [filters, setFilters] = useState<PaymentFilters>({ page: 0, size: 10 });
  const { data, isLoading, isFetching, isError } = useGetLiabilityPayments(filters);
  const changeFilter = (key: keyof LiabilityPaymentSearchFilter, value: string | number | undefined) => {
    setDraft((current) => ({ ...current, [key]: value || undefined }));
  };
  const applyFilters = () => setFilters({ ...draft, page: 0, size: 10 });
  const clearFilters = () => {
    setDraft({});
    setFilters({ page: 0, size: 10 });
  };

  const exportPayments = async () => {
    await downloadPaginatedExcel<LiabilityPaymentSearchResponse>({
      title: "Liability Payments",
      sheetName: "Liability Payments",
      fileName: "liability-payments.xlsx",
      pageSize: data?.size ?? filters.size ?? 10,
      columns: [
        { header: "Payment date", width: 22, getValue: (payment) => formatDateTime(payment.paymentDate) },
        { header: "Amount paid", width: 18, getValue: (payment) => payment.amountPaid.toLocaleString() },
        { header: "Reference", width: 28, getValue: (payment) => payment.reference ?? "—" },
        { header: "Liability ID", width: 38, getValue: (payment) => payment.liabilityId },
        { header: "Payment schedule ID", width: 38, getValue: (payment) => payment.paymentScheduleId ?? "—" },
      ],
      fetchPage: async (page, size) => {
        const response = await api.get<PaginatedResponse<LiabilityPaymentSearchResponse>>(
          API_ENDPOINTS.LIABILITIES.PAYMENTS,
          { params: { ...filters, page, size } },
        );
        return response.data;
      },
    });
  };

  return (
    <RecordListView
      title="Liability Payments"
      basePath="/liabilities/payments"
      columns={columns}
      data={data}
      isLoading={isLoading}
      isFetching={isFetching}
      error={isError}
      onExport={exportPayments}
      exportErrorMessage="Unable to download liability payments. Please try again."
      page={filters.page ?? 0}
      onPageChange={(page) => setFilters((current) => ({ ...current, page }))}
      filters={
        <>
          <div className="mb-3 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
            <TextSearchInput name="liabilityId" label="Liability ID" placeholder="Enter liability ID" value={draft.liabilityId ?? ""} onChange={(value) => changeFilter("liabilityId", value)} />
            <TextSearchInput name="reference" label="Reference" placeholder="Search reference" value={draft.reference ?? ""} onChange={(value) => changeFilter("reference", value)} />
            <NumberSearchInput name="minAmountPaid" label="Minimum payment" placeholder="Any amount" value={draft.minAmountPaid ?? ""} onChange={(value) => changeFilter("minAmountPaid", value)} />
            <NumberSearchInput name="maxAmountPaid" label="Maximum payment" placeholder="Any amount" value={draft.maxAmountPaid ?? ""} onChange={(value) => changeFilter("maxAmountPaid", value)} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Results: {data?.totalElements ?? 0}</span>
            <div className="flex gap-3">
              <BlueButton label="Search" icon={Search} onClick={applyFilters} />
              <WhiteButton label="Clear" onClick={clearFilters} />
            </div>
          </div>
        </>
      }
    />
  );
};

export default LiabilityPaymentsView;
