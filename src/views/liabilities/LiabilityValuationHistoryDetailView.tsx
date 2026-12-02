"use client"

import AssetResultsLoadingSpinner from "@/src/components/ui/loading_state/AssetResultsLoadingSpinner";
import { useGetLiabilityValuationHistory } from "@/src/hooks/liabilities/useLiabilityValuationHistory";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import { formatFinancialNumber } from "@/src/views/asset_properties/financial_assets/utils/formatFinancialNumber";
import Link from "next/link";

const LiabilityValuationHistoryDetailView = ({ id }: { id: string }) => {
  const { data, isLoading, isError } = useGetLiabilityValuationHistory(id);

  return (
    <section className="px-10 py-10">
      <Link href="/liabilities/valuation-history" className="mb-5 inline-block text-sm text-blue-700 hover:underline">
        Back to Liability Valuation History
      </Link>
      <div className="rounded-lg border bg-white p-8">
        <h1 className="mb-5 border-b pb-4 text-2xl font-medium">
          {data?.liabilityName ?? "Liability valuation"}
        </h1>
        {isError ? (
          <p role="alert" className="text-sm text-red-600">Could not load this liability valuation record.</p>
        ) : isLoading ? (
          <AssetResultsLoadingSpinner />
        ) : data ? (
          <dl className="grid gap-5 sm:grid-cols-2">
            <div><dt className="text-gray-500">Liability ID</dt><dd>{data.liabilityId}</dd></div>
            <div><dt className="text-gray-500">Outstanding amount</dt><dd>{data.currency} {formatFinancialNumber(data.outstandingAmount)}</dd></div>
            <div><dt className="text-gray-500">Recorded at</dt><dd>{formatDateTime(data.recordedAt)}</dd></div>
          </dl>
        ) : null}
      </div>
    </section>
  );
};

export default LiabilityValuationHistoryDetailView;
