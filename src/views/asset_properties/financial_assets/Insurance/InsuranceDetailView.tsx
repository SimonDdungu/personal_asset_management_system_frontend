"use client"
import DownloadRecordAsPdfButton from '@/src/components/ui/buttons/DownloadRecordAsPdfButton'
import FinancialDetailViewLayout from '@/src/components/ui/layout/FinancialDetailViewLayout'
import { useGetInsuranceAsset } from '@/src/hooks/asset-properties/financial-assets/insurance/useInsurance'
import { createAssetPdfSections } from '@/src/util/pdf/createAssetPdfSections'
import { PdfField } from '@/src/util/pdf/downloadRecordAsPdf'
import FinancialAssetPropertyGrid from '../components/FinancialAssetPropertyGrid'
import { formatFinancialNumber } from '../utils/formatFinancialNumber'

const InsuranceDetailView = ({id}: {id: string}) => {
  const {data, isLoading, isFetching} = useGetInsuranceAsset(id)
  const documents = data?.documents?.[0]?.documents
  const documentUploadId = data?.documents?.[0]?.id

  const fields: PdfField[] = [
    {label: 'Provider', value: data?.provider ?? 'N/A'},
    {label: 'Premium amount', value: data ? `${data.currency} ${formatFinancialNumber(data.premiumAmount)}` : 'N/A'},
    {label: 'Premium frequency', value: data?.premiumFrequency ?? 'N/A'},
    {label: 'Start date', value: data?.startDate ?? 'N/A'},
    {label: 'End date', value: data?.endDate ?? 'N/A'},
  ]
  const pdfSections = data ? createAssetPdfSections(data, [{title: 'Insurance details', fields}]) : []

  return (
    <FinancialDetailViewLayout
      itemId={data?.id ?? ''}
      assetId={data?.assetId ?? ''}
      assetCategory={data?.assetCategory ?? 'Insurance Policies'}
      assetName={data?.assetName ?? ''}
      assetLabel={data?.provider ?? 'Insurance Policy'}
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
      basePath='/assets/financial/insurance'
      headerActions={<DownloadRecordAsPdfButton title={data?.assetName ?? 'Insurance policy'} sections={pdfSections} disabled={!data || isLoading || isFetching}/>}
    >
      <FinancialAssetPropertyGrid fields={fields}/>
    </FinancialDetailViewLayout>
  )
}

export default InsuranceDetailView
