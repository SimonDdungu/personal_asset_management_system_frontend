"use client"

import AssetResultsLoadingSpinner from "@/src/components/ui/loading_state/AssetResultsLoadingSpinner";
import { useGetLiabilityMonthlyTrend, useGetTopLiabilities, useGetTotalLiabilities } from "@/src/hooks/liabilities/useLiabilities";
import { LiabilityLargestResponse, LiabilityMonthlyTrend } from "@/src/interfaces/liability/liabilityTypes";
import { formatFinancialNumber } from "@/src/views/asset_properties/financial_assets/utils/formatFinancialNumber";
import { flexRender } from "@tanstack/react-table";
import { getCoreRowModel, LegacyColumnDef, useLegacyTable } from "@tanstack/react-table/legacy";

const topLiabilityColumns: LegacyColumnDef<LiabilityLargestResponse>[] = [
  { accessorKey: "name", header: "Liability" },
  { accessorKey: "total", header: "Outstanding amount", cell: ({ row }) => formatFinancialNumber(row.original.total) },
];

const trendColumns: LegacyColumnDef<LiabilityMonthlyTrend>[] = [
  { accessorKey: "month", header: "Month" },
  { accessorKey: "total", header: "Total", cell: ({ row }) => formatFinancialNumber(row.original.total) },
];

const AnalyticsTable = <T extends object>({
  columns,
  data,
}: {
  columns: LegacyColumnDef<T>[];
  data: T[];
}) => {
  const table = useLegacyTable({ columns, data, getCoreRowModel: getCoreRowModel() });

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th key={header.id} className="whitespace-nowrap px-4 py-3 font-medium text-gray-700">
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-gray-100">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="whitespace-nowrap px-4 py-3 text-gray-800">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const LiabilitiesAnalyticsView = () => {
  const { data: totals, isLoading: totalsLoading, isError: totalsError } = useGetTotalLiabilities();
  const { data: top, isLoading: topLoading, isError: topError } = useGetTopLiabilities();
  const {
    data: trend,
    isLoading: trendLoading,
    isError: trendError,
  } = useGetLiabilityMonthlyTrend(new Date().getFullYear());

  return (
    <section className="flex flex-col gap-6 px-10 py-10">
      <header>
        <h1 className="border-b pb-3 text-xl">Liability Analytics</h1>
        <p className="mt-2 text-sm text-gray-600">Summary, largest liabilities, and this year&apos;s monthly trend.</p>
      </header>

      <section>
        <h2 className="mb-3 text-lg font-medium">Totals by currency</h2>
        {totalsError ? (
          <p role="alert" className="text-sm text-red-600">Could not load liability totals.</p>
        ) : totalsLoading ? (
          <AssetResultsLoadingSpinner />
        ) : (totals?.length ?? 0) > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {totals?.map((item) => (
              <article key={item.currency} className="rounded-lg border bg-white p-5">
                <p className="text-sm text-gray-600">{item.currency}</p>
                <p className="mt-2 text-xl font-semibold">{formatFinancialNumber(item.total)}</p>
                <p className="mt-1 text-xs text-gray-500">{item.count} liabilities</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed p-4 text-sm text-gray-600">No liability totals available.</p>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium">Largest liabilities</h2>
        {topError ? (
          <p role="alert" className="text-sm text-red-600">Could not load largest liabilities.</p>
        ) : topLoading ? (
          <AssetResultsLoadingSpinner />
        ) : (top?.length ?? 0) > 0 ? (
          <AnalyticsTable columns={topLiabilityColumns} data={top ?? []} />
        ) : (
          <p className="rounded-lg border border-dashed p-4 text-sm text-gray-600">No liabilities available.</p>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium">Monthly trend ({new Date().getFullYear()})</h2>
        {trendError ? (
          <p role="alert" className="text-sm text-red-600">Could not load the liability trend.</p>
        ) : trendLoading ? (
          <AssetResultsLoadingSpinner />
        ) : (trend?.length ?? 0) > 0 ? (
          <AnalyticsTable columns={trendColumns} data={trend ?? []} />
        ) : (
          <p className="rounded-lg border border-dashed p-4 text-sm text-gray-600">No monthly trend available.</p>
        )}
      </section>
    </section>
  );
};

export default LiabilitiesAnalyticsView;
