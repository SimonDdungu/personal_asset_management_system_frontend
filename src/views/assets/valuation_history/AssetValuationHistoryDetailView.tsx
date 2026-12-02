"use client"

import { useDeleteAssetValuationHistory, useGetAssetValuationHistory } from "@/src/hooks/assets/useAssetValuationHistory";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import RecordDetailView from "@/src/views/shared/RecordDetailView";

const AssetValuationHistoryDetailView = ({ id }: { id: string }) => {
  const { data, isLoading, isFetching, isError } = useGetAssetValuationHistory(id);
  const deleteHistory = useDeleteAssetValuationHistory();

  return (
    <RecordDetailView
      title="Valuation History"
      recordName={data?.assetName ?? "Asset valuation"}
      basePath="/assets/valuation-history"
      isLoading={isLoading}
      isFetching={isFetching}
      hasError={isError}
      isDeleting={deleteHistory.isPending}
      onDelete={() => deleteHistory.mutateAsync(id).then(() => undefined)}
    >
      {isError ? (
        <p role="alert" className="text-sm text-red-600">Could not load this valuation history record.</p>
      ) : (
        <dl className="grid gap-5 sm:grid-cols-2">
          <div><dt className="text-gray-500">Asset</dt><dd>{data?.assetName ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Asset ID</dt><dd>{data?.assetId ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Valuation</dt><dd>{data ? `${data.currency} ${data.value.toLocaleString()}` : "—"}</dd></div>
          <div><dt className="text-gray-500">Recorded at</dt><dd>{data?.recordedAt ? formatDateTime(data.recordedAt) : "—"}</dd></div>
        </dl>
      )}
    </RecordDetailView>
  );
};

export default AssetValuationHistoryDetailView;
