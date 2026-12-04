"use client"

import { BlueButton, GreenButton } from "@/src/components/ui";
import AssetResultsLoadingSpinner from "@/src/components/ui/loading_state/AssetResultsLoadingSpinner";
import Pagination from "@/src/components/ui/pagination/Pagination";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import { flexRender } from "@tanstack/react-table";
import { getCoreRowModel, LegacyColumnDef, useLegacyTable } from "@tanstack/react-table/legacy";
import { CircleX, Download, Plus } from "lucide-react";
import Link from "next/link";
import { ReactNode, useState } from "react";

interface RecordListViewProps<T extends { id: string }> {
  title: string;
  basePath: string;
  createPath?: string;
  createLabel?: string;
  columns: LegacyColumnDef<T>[];
  data?: PaginatedResponse<T>;
  isLoading: boolean;
  isFetching: boolean;
  page: number;
  onPageChange: (page: number) => void;
  filters: ReactNode;
  error?: boolean;
  onExport?: () => Promise<void>;
  exportErrorMessage?: string;
}

const RecordListView = <T extends { id: string }>({
  title,
  basePath,
  createPath,
  createLabel,
  columns,
  data,
  isLoading,
  isFetching,
  page,
  onPageChange,
  filters,
  error,
  onExport,
  exportErrorMessage,
}: RecordListViewProps<T>) => {
  const [isExporting, setIsExporting] = useState(false);
  const actionsColumn: LegacyColumnDef<T> = {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <Link href={`${basePath}/${row.original.id}`} className="text-blue-700 hover:underline">
        View details
      </Link>
    ),
  };
  const table = useLegacyTable({
    data: data?.content ?? [],
    columns: [...columns, actionsColumn],
    getCoreRowModel: getCoreRowModel(),
  });

  const exportRecords = async () => {
    if (!onExport) return;

    setIsExporting(true);
    try {
      await onExport();
    } catch (exportError) {
      console.error(`Failed to export ${title.toLowerCase()} as Excel.`, exportError);
      window.alert(exportErrorMessage ?? `Unable to download ${title.toLowerCase()}. Please try again.`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section className="px-10 py-10">
      <div className="mb-5 flex items-center justify-between border-b pb-3">
        <h1 className="text-xl">All {title}</h1>
        <div className="flex items-center gap-3">
          {onExport && (
            <GreenButton
              label={isExporting ? "Preparing Excel..." : "Download as Excel"}
              icon={Download}
              onClick={exportRecords}
              disabled={isLoading || isFetching || isExporting || error || !data?.totalElements}
              button
            />
          )}
          {createPath && createLabel && (
            <BlueButton link={createPath} label={createLabel} icon={Plus} />
          )}
        </div>
      </div>

      <div className="mb-5 rounded-lg border bg-white p-5">
        {filters}
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Could not load {title.toLowerCase()}. Please try again.
        </p>
      ) : isLoading || isFetching ? (
        <AssetResultsLoadingSpinner />
      ) : (data?.content?.length ?? 0) > 0 ? (
        <>
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th key={header.id} scope="col" className="whitespace-nowrap px-4 py-3 font-medium text-gray-700">
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-gray-100">
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50">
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
          <div className="mt-10">
            <Pagination
              page={data?.number ?? page}
              totalPages={data?.totalPages ?? 0}
              first={data?.first ?? true}
              last={data?.last ?? true}
              onPageChange={onPageChange}
            />
          </div>
        </>
      ) : (
        <div className="mx-auto flex h-72 w-max flex-col items-center justify-center gap-y-2">
          <CircleX />
          <span className="text-center text-sm">No results available</span>
        </div>
      )}
    </section>
  );
};

export default RecordListView;
