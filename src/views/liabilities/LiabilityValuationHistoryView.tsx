"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import NumberSearchInput from "@/src/components/ui/input/NumberSearchInput";
import TextSearchInput from "@/src/components/ui/input/TextSearchInput";
import { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { useGetLiabilityValuationHistories } from "@/src/hooks/liabilities/useLiabilityValuationHistory";
import {
  LiabilityValuationHistorySearchResponse,
} from "@/src/interfaces/liability/liabilityTypes";
import { LiabilityValuationHistorySearchFilter } from "@/src/interfaces/liability/liabilitySearchFilters";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import { formatFinancialNumber } from "@/src/views/asset_properties/financial_assets/utils/formatFinancialNumber";
import RecordListView from "@/src/views/shared/RecordListView";
import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import api from "@/src/lib/api";
import { downloadPaginatedExcel } from "@/src/util/excel/downloadPaginatedExcel";
import { Search } from "lucide-react";
import { useState } from "react";

type ValuationFilters = LiabilityValuationHistorySearchFilter & PaginationFilters;

const columns: LegacyColumnDef<LiabilityValuationHistorySearchResponse>[] = [
  { accessorKey: "liabilityName", header: "Liability" },
  { accessorKey: "outstandingAmount", header: "Outstanding amount", cell: ({ row }) => `${row.original.currency} ${formatFinancialNumber(row.original.outstandingAmount)}` },
  { accessorKey: "recordedAt", header: "Recorded", cell: ({ row }) => formatDateTime(row.original.recordedAt) },
  { accessorKey: "liabilityId", header: "Liability ID" },
];

const LiabilityValuationHistoryView = () => {
  const [draft, setDraft] = useState<LiabilityValuationHistorySearchFilter>({});
  const [filters, setFilters] = useState<ValuationFilters>({ page: 0, size: 10 });
  const { data, isLoading, isFetching, isError } = useGetLiabilityValuationHistories(filters);
  const changeFilter = (key: keyof LiabilityValuationHistorySearchFilter, value: string | number | undefined) => {
    setDraft((current) => ({ ...current, [key]: value === "" || value === undefined ? undefined : value }));
  };
  const applyFilters = () => setFilters({ ...draft, page: 0, size: 10 });
  const clearFilters = () => {
    setDraft({});
    setFilters({ page: 0, size: 10 });
  };

  const exportValuationHistory = async () => {
    await downloadPaginatedExcel<LiabilityValuationHistorySearchResponse>({
      title: "Liability Valuation History",
      sheetName: "Valuation History",
      fileName: "liability-valuation-history.xlsx",
      pageSize: data?.size ?? filters.size ?? 10,
      columns: [
        { header: "Liability", width: 28, getValue: (history) => history.liabilityName },
        { header: "Currency", width: 12, getValue: (history) => history.currency },
        { header: "Outstanding amount", width: 20, getValue: (history) => formatFinancialNumber(history.outstandingAmount) },
        { header: "Recorded", width: 22, getValue: (history) => formatDateTime(history.recordedAt) },
        { header: "Liability ID", width: 38, getValue: (history) => history.liabilityId },
      ],
      fetchPage: async (page, size) => {
        const response = await api.get<PaginatedResponse<LiabilityValuationHistorySearchResponse>>(
          API_ENDPOINTS.LIABILITIES.VALUATION_HISTORY,
          { params: { ...filters, page, size } },
        );
        return response.data;
      },
    });
  };

  return (
    <RecordListView
      title="Liability Valuation History"
      basePath="/liabilities/valuation-history"
      columns={columns}
      data={data}
      isLoading={isLoading}
      isFetching={isFetching}
      error={isError}
      onExport={exportValuationHistory}
      exportErrorMessage="Unable to download liability valuation history. Please try again."
      page={filters.page ?? 0}
      onPageChange={(page) => setFilters((current) => ({ ...current, page }))}
      filters={
        <>
          <div className="mb-3 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
            <TextSearchInput name="liabilityId" label="Liability ID" placeholder="Enter liability ID" value={draft.liabilityId ?? ""} onChange={(value) => changeFilter("liabilityId", value)} />
            <TextSearchInput name="currency" label="Currency" placeholder="e.g. USD" value={draft.currency ?? ""} onChange={(value) => changeFilter("currency", value)} />
            <NumberSearchInput name="minOutstandingAmount" label="Minimum outstanding amount" placeholder="Enter minimum outstanding amount" value={draft.minOutstandingAmount ?? ""} onChange={(value) => changeFilter("minOutstandingAmount", value)} />
            <NumberSearchInput name="maxOutstandingAmount" label="Maximum outstanding amount" placeholder="Enter maximum outstanding amount" value={draft.maxOutstandingAmount ?? ""} onChange={(value) => changeFilter("maxOutstandingAmount", value)} />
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

export default LiabilityValuationHistoryView;
