"use client"
import DownloadRecordAsPdfButton from '@/src/components/ui/buttons/DownloadRecordAsPdfButton'
import FinancialDetailViewLayout from '@/src/components/ui/layout/FinancialDetailViewLayout'
import { useGetBankAccountAsset } from '@/src/hooks/asset-properties/financial-assets/bank_account/useBankAccount'
import { createAssetPdfSections } from '@/src/util/pdf/createAssetPdfSections'
import { PdfField } from '@/src/util/pdf/downloadRecordAsPdf'
import FinancialAssetPropertyGrid from '../components/FinancialAssetPropertyGrid'
import { formatFinancialNumber } from '../utils/formatFinancialNumber'

const BankAccountsDetailView = ({id}: {id: string}) => {
  const {data, isLoading, isFetching} = useGetBankAccountAsset(id)
  const documents = data?.documents?.[0]?.documents
  const documentUploadId = data?.documents?.[0]?.id

  const fields: PdfField[] = [
    {label: 'Bank', value: data?.bank ?? 'N/A'},
    {label: 'Account number', value: data?.bankAccountNumber ?? 'N/A'},
    {label: 'Current balance', value: data ? `${data.currency} ${formatFinancialNumber(data.currentBalance)}` : 'N/A'},
    ...(typeof data?.previousBalance === 'number'
      ? [{label: 'Previous balance', value: `${data.currency} ${formatFinancialNumber(data.previousBalance)}`}]
      : []),
    ...(typeof data?.interestRate === 'number'
      ? [{label: 'Interest rate', value: `${formatFinancialNumber(data.interestRate)}%`}]
      : []),
  ]
  const pdfSections = data ? createAssetPdfSections({
    ...data,
    currentValue: data.currentBalance,
    currentValueUpdatedAt: data.currentBalanceUpdatedAt,
  }, [{title: 'Bank account details', fields}]) : []

  return (
    <FinancialDetailViewLayout
      itemId={data?.id ?? ''}
      assetId={data?.assetId ?? ''}
      assetCategory='Bank Accounts'
      assetName={data?.assetName ?? ''}
      assetLabel={data?.bank ?? 'Bank Account'}
      assetDocuments={documents}
      assetUploadDocId={documentUploadId}
      currentCurrency={data?.currency ?? ''}
      currentValue={data?.currentBalance}
      description={data?.description}
      createdAt={data?.createdAt ?? ''}
      updatedAt={data?.updatedAt ?? ''}
      currentValueUpdatedAt={data?.currentBalanceUpdatedAt ?? ''}
      isLoading={isLoading}
      isFetching={isFetching}
      basePath='/assets/financial/bank-accounts'
      headerActions={<DownloadRecordAsPdfButton title={data?.assetName ?? 'Bank account'} sections={pdfSections} disabled={!data || isLoading || isFetching}/>}
    >
      <FinancialAssetPropertyGrid fields={fields}/>
    </FinancialDetailViewLayout>
  )
}

export default BankAccountsDetailView
