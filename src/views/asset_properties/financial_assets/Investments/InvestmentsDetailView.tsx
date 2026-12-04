"use client"
import DownloadRecordAsPdfButton from '@/src/components/ui/buttons/DownloadRecordAsPdfButton'
import FinancialDetailViewLayout from '@/src/components/ui/layout/FinancialDetailViewLayout'
import { useGetInvestmentAsset } from '@/src/hooks/asset-properties/financial-assets/investment/useInvestment'
import { createAssetPdfSections } from '@/src/util/pdf/createAssetPdfSections'
import { PdfField } from '@/src/util/pdf/downloadRecordAsPdf'
import FinancialAssetPropertyGrid from '../components/FinancialAssetPropertyGrid'
import { formatFinancialNumber, formatOptionalFinancialNumber } from '../utils/formatFinancialNumber'

const InvestmentsDetailView = ({id}: {id: string}) => {
  const {data, isLoading, isFetching} = useGetInvestmentAsset(id)
  const documents = data?.documents?.[0]?.documents
  const documentUploadId = data?.documents?.[0]?.id

  const fields: PdfField[] = [
    {label: 'Quantity', value: formatOptionalFinancialNumber(data?.quantity)},
    {label: 'Institution', value: data?.institution ?? 'N/A'},
    ...(typeof data?.interestRate === 'number'
      ? [{label: 'Interest rate', value: `${formatFinancialNumber(data.interestRate)}%`}]
      : []),
    {label: 'Reference number', value: data?.referenceNumber ?? 'N/A'},
  ]
  const pdfSections = data ? createAssetPdfSections(data, [{title: 'Investment details', fields}]) : []

  return (
    <FinancialDetailViewLayout
      itemId={data?.id ?? ''}
      assetId={data?.assetId ?? ''}
      assetCategory={data?.assetCategory ?? 'Investments'}
      assetName={data?.assetName ?? ''}
      assetLabel='Investment'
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
      basePath='/assets/financial/investments'
      headerActions={<DownloadRecordAsPdfButton title={data?.assetName ?? 'Investment'} sections={pdfSections} disabled={!data || isLoading || isFetching}/>}
    >
      <FinancialAssetPropertyGrid fields={fields}/>
    </FinancialDetailViewLayout>
  )
}

export default InvestmentsDetailView
