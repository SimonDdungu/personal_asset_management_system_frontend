"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import NumberSearchInput from "@/src/components/ui/input/NumberSearchInput";
import TextSearchInput from "@/src/components/ui/input/TextSearchInput";
import { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { useGetAssetValuationHistories } from "@/src/hooks/assets/useAssetValuationHistory";
import { AssetValuationHistorySearchFilter, AssetValuationHistorySearchResponse } from "@/src/interfaces/asset_properties/assetTypes";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import RecordListView from "@/src/views/shared/RecordListView";
import { Search } from "lucide-react";
import { useState } from "react";

type ValuationFilters = AssetValuationHistorySearchFilter & PaginationFilters;

const columns: LegacyColumnDef<AssetValuationHistorySearchResponse>[] = [
  { accessorKey: "assetName", header: "Asset" },
  { accessorKey: "value", header: "Valuation", cell: ({ row }) => `${row.original.currency} ${row.original.value.toLocaleString()}` },
  { accessorKey: "recordedAt", header: "Recorded", cell: ({ row }) => formatDateTime(row.original.recordedAt) },
  { accessorKey: "assetId", header: "Asset ID" },
];

const AssetValuationHistoriesView = () => {
  const [draft, setDraft] = useState<AssetValuationHistorySearchFilter>({});
  const [filters, setFilters] = useState<ValuationFilters>({ page: 0, size: 10 });
  const { data, isLoading, isFetching, isError } = useGetAssetValuationHistories(filters);
  const changeFilter = (key: keyof AssetValuationHistorySearchFilter, value: string | number | undefined) => {
    setDraft((current) => ({ ...current, [key]: value || undefined }));
  };
  const applyFilters = () => setFilters({ ...draft, page: 0, size: 10 });
  const clearFilters = () => {
    setDraft({});
    setFilters({ page: 0, size: 10 });
  };

  return (
    <RecordListView
      title="Valuation Histories"
      basePath="/assets/valuation-history"
      createPath="/assets/valuation-history/new"
      createLabel="Record Valuation"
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
            <TextSearchInput name="assetId" label="Asset ID" placeholder="Enter asset ID" value={draft.assetId ?? ""} onChange={(value) => changeFilter("assetId", value)} />
            <TextSearchInput name="currency" label="Currency" placeholder="e.g. USD" value={draft.currency ?? ""} onChange={(value) => changeFilter("currency", value)} />
            <NumberSearchInput name="minValue" label="Minimum valuation" placeholder="Any amount" value={draft.minValue ?? ""} onChange={(value) => changeFilter("minValue", value)} />
            <NumberSearchInput name="maxValue" label="Maximum valuation" placeholder="Any amount" value={draft.maxValue ?? ""} onChange={(value) => changeFilter("maxValue", value)} />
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

export default AssetValuationHistoriesView;
