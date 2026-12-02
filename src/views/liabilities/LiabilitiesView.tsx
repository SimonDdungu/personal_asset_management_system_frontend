"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import NumberSearchInput from "@/src/components/ui/input/NumberSearchInput";
import TextSearchInput from "@/src/components/ui/input/TextSearchInput";
import { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { LiabilitySearchFilter } from "@/src/interfaces/liability/liabilitySearchFilters";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { LiabilitySearchResponse } from "@/src/interfaces/liability/liabilityTypes";
import { useGetLiabilities } from "@/src/hooks/liabilities/useLiabilities";
import { formatFinancialNumber } from "@/src/views/asset_properties/financial_assets/utils/formatFinancialNumber";
import RecordListView from "@/src/views/shared/RecordListView";
import { Search } from "lucide-react";
import { useState } from "react";

type LiabilityFilters = LiabilitySearchFilter & PaginationFilters;

const columns: LegacyColumnDef<LiabilitySearchResponse>[] = [
  { accessorKey: "creditor", header: "Creditor" },
  { accessorKey: "category", header: "Category" },
  {
    accessorKey: "outstandingAmount",
    header: "Outstanding",
    cell: ({ row }) => `${row.original.currency} ${formatFinancialNumber(row.original.outstandingAmount)}`,
  },
  { accessorKey: "secured", header: "Secured", cell: ({ row }) => row.original.secured ? "Yes" : "No" },
  { accessorKey: "maturityDate", header: "Maturity date", cell: ({ row }) => row.original.maturityDate ?? "—" },
];

const LiabilitiesView = () => {
  const [draft, setDraft] = useState<LiabilitySearchFilter>({});
  const [filters, setFilters] = useState<LiabilityFilters>({ page: 0, size: 10 });
  const { data, isLoading, isFetching, isError } = useGetLiabilities(filters);

  const setTextFilter = (key: keyof LiabilitySearchFilter, value: string | number | undefined) => {
    setDraft((current) => ({ ...current, [key]: value || undefined }));
  };

  const applyFilters = () => setFilters({ ...draft, page: 0, size: 10 });
  const clearFilters = () => {
    setDraft({});
    setFilters({ page: 0, size: 10 });
  };

  return (
    <RecordListView
      title="Liabilities"
      basePath="/liabilities"
      createPath="/liabilities/new"
      createLabel="Add Liability"
      columns={columns}
      data={data}
      isLoading={isLoading}
      isFetching={isFetching}
      error={isError}
      page={filters.page ?? 0}
      onPageChange={(page) => setFilters((current) => ({ ...current, page }))}
      filters={
        <>
          <div className="mb-3 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
            <TextSearchInput name="creditor" label="Creditor" placeholder="Search creditor" value={draft.creditor ?? ""} onChange={(value) => setTextFilter("creditor", value)} />
            <TextSearchInput name="category" label="Category" placeholder="Search category" value={draft.category ?? ""} onChange={(value) => setTextFilter("category", value)} />
            <TextSearchInput name="currency" label="Currency" placeholder="e.g. USD" value={draft.currency ?? ""} onChange={(value) => setTextFilter("currency", value)} />
            <NumberSearchInput name="maxOutstandingAmount" label="Maximum outstanding" placeholder="Any amount" value={draft.maxOutstandingAmount ?? ""} onChange={(value) => setTextFilter("maxOutstandingAmount", value)} />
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

export default LiabilitiesView;
