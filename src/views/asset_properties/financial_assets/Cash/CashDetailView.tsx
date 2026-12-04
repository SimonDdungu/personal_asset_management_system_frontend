"use client"
import DownloadRecordAsPdfButton from '@/src/components/ui/buttons/DownloadRecordAsPdfButton'
import FinancialDetailViewLayout from '@/src/components/ui/layout/FinancialDetailViewLayout'
import { useGetPhysicalCashAsset } from '@/src/hooks/asset-properties/financial-assets/physical_cash/usePhysicalCash'
import { createAssetPdfSections } from '@/src/util/pdf/createAssetPdfSections'

const CashDetailView = ({id}: {id: string}) => {
  const {data, isLoading, isFetching} = useGetPhysicalCashAsset(id)
  const documents = data?.documents?.[0]?.documents
  const documentUploadId = data?.documents?.[0]?.id
  const pdfSections = data ? createAssetPdfSections(data) : []

  return (
    <FinancialDetailViewLayout
      itemId={data?.id ?? ''}
      assetId={data?.assetId ?? ''}
      assetCategory={data?.assetCategory ?? 'Cash'}
      assetName={data?.assetName ?? ''}
      assetLabel='Cash'
      assetDocuments={documents}
      assetUploadDocId={documentUploadId}
      currentCurrency={data?.currency ?? ''}
      currentValue={data?.currentValue}
      description={data?.description}
      createdAt={data?.createdAt ?? ''}
      updatedAt={data?.updatedAt ?? ''}
      currentValueUpdatedAt={data?.currentValueUpdatedAt ?? ''}
      isLoading={isLoading}
      isFetching={isFetching}
      basePath='/assets/financial/cash'
      headerActions={<DownloadRecordAsPdfButton title={data?.assetName ?? 'Cash'} sections={pdfSections} disabled={!data || isLoading || isFetching}/>}
    >
      {null}
    </FinancialDetailViewLayout>
  )
}

export default CashDetailView
