"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import NumberSearchInput from "@/src/components/ui/input/NumberSearchInput";
import SelectInput from "@/src/components/ui/input/SelectInput";
import TextSearchInput from "@/src/components/ui/input/TextSearchInput";
import { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { currencyOptions } from "@/src/constants/currency/currency";
import { liabilityCategories } from "@/src/constants/liability_options/liability_category";
import { LiabilitySearchFilter } from "@/src/interfaces/liability/liabilitySearchFilters";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { LiabilitySearchResponse } from "@/src/interfaces/liability/liabilityTypes";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import { useGetLiabilities } from "@/src/hooks/liabilities/useLiabilities";
import { formatFinancialNumber } from "@/src/views/asset_properties/financial_assets/utils/formatFinancialNumber";
import { formatLiabilityCategory } from "@/src/util/liability/formatLiabilityCategory";
import RecordListView from "@/src/views/shared/RecordListView";
import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import api from "@/src/lib/api";
import { downloadPaginatedExcel } from "@/src/util/excel/downloadPaginatedExcel";
import { Search } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

type LiabilityFilters = LiabilitySearchFilter & PaginationFilters;

const columns: LegacyColumnDef<LiabilitySearchResponse>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "creditor", header: "Creditor" },
  { accessorKey: "category", header: "Category", cell: ({ row }) => formatLiabilityCategory(row.original.category) },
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
  const categoryFilter = useForm<{ category: string }>({ defaultValues: { category: "" } });
  const currencyFilter = useForm<{ currency: string }>({ defaultValues: { currency: "" } });
  const { data, isLoading, isFetching, isError } = useGetLiabilities(filters);

  const setTextFilter = (key: keyof LiabilitySearchFilter, value: string | number | undefined) => {
    setDraft((current) => ({ ...current, [key]: value || undefined }));
  };

  const applyFilters = () => setFilters({ ...draft, page: 0, size: 10 });
  const clearFilters = () => {
    setDraft({});
    categoryFilter.reset({ category: "" });
    currencyFilter.reset({ currency: "" });
    setFilters({ page: 0, size: 10 });
  };

  const exportLiabilities = async () => {
    await downloadPaginatedExcel<LiabilitySearchResponse>({
      title: "Liabilities",
      sheetName: "Liabilities",
      fileName: "liabilities.xlsx",
      pageSize: data?.size ?? filters.size ?? 10,
      columns: [
        { header: "Name", width: 28, getValue: (liability) => liability.name },
        { header: "Creditor", width: 28, getValue: (liability) => liability.creditor },
        { header: "Category", width: 24, getValue: (liability) => formatLiabilityCategory(liability.category) },
        { header: "Currency", width: 12, getValue: (liability) => liability.currency },
        { header: "Original amount", width: 18, getValue: (liability) => formatFinancialNumber(liability.originalAmount) },
        { header: "Outstanding amount", width: 20, getValue: (liability) => formatFinancialNumber(liability.outstandingAmount) },
        { header: "Secured", width: 12, getValue: (liability) => liability.secured ? "Yes" : "No" },
        { header: "Maturity date", width: 18, getValue: (liability) => liability.maturityDate ?? "—" },
      ],
      fetchPage: async (page, size) => {
        const response = await api.get<PaginatedResponse<LiabilitySearchResponse>>(
          API_ENDPOINTS.LIABILITIES.BASE,
          { params: { ...filters, page, size } },
        );
        return response.data;
      },
    });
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
      onExport={exportLiabilities}
      exportErrorMessage="Unable to download liabilities. Please try again."
      page={filters.page ?? 0}
      onPageChange={(page) => setFilters((current) => ({ ...current, page }))}
      filters={
        <>
          <div className="mb-3 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-5">
            <TextSearchInput name="creditor" label="Creditor" placeholder="Search creditor" value={draft.creditor ?? ""} onChange={(value) => setTextFilter("creditor", value)} />
            <SelectInput
              label="Category"
              name="category"
              placeholder="Select liability category"
              options={liabilityCategories}
              control={categoryFilter.control}
              register={categoryFilter.register}
              onChange={(value) => setTextFilter("category", value)}
            />
            <SelectInput
              label="Currency"
              name="currency"
              placeholder="Select currency"
              options={currencyOptions}
              control={currencyFilter.control}
              register={currencyFilter.register}
              onChange={(value) => setTextFilter("currency", value)}
            />
            <NumberSearchInput name="minOutstandingAmount" label="Minimum outstanding" placeholder="Enter minimum outstanding amount" value={draft.minOutstandingAmount ?? ""} onChange={(value) => setTextFilter("minOutstandingAmount", value)} />
            <NumberSearchInput name="maxOutstandingAmount" label="Maximum outstanding" placeholder="Enter maximum outstanding amount" value={draft.maxOutstandingAmount ?? ""} onChange={(value) => setTextFilter("maxOutstandingAmount", value)} />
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
