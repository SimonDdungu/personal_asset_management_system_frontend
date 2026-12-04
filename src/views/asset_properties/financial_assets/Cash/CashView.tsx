"use client"
import { LegacyColumnDef } from '@tanstack/react-table/legacy'
import { API_ENDPOINTS } from '@/src/constants/endpoints/apiEndpoints'
import { useGetPhysicalCashAssets } from '@/src/hooks/asset-properties/financial-assets/physical_cash/usePhysicalCash'
import { PhysicalCashSearchResponse } from '@/src/interfaces/asset_properties/financial/physicalCashTypes'
import { PaginatedResponse } from '@/src/interfaces/pagination/pagination-response'
import { PhysicalCashAssetFilters } from '@/src/interfaces/search_filters/financial/physicalCash_SearchFilters'
import api from '@/src/lib/api'
import { DownloadPaginatedExcelOptions } from '@/src/util/excel/downloadPaginatedExcel'
import FinancialAssetListView, { FinancialAssetSearchField } from '../components/FinancialAssetListView'
import { useFinancialAssetFilters } from '../features/useFinancialAssetFilters'
import { formatFinancialNumber } from '../utils/formatFinancialNumber'

const columns: LegacyColumnDef<PhysicalCashSearchResponse>[] = [
  { accessorKey: 'assetName', header: 'Asset Name' },
  { accessorKey: 'currency', header: 'Currency' },
  {
    accessorKey: 'currentValue',
    header: 'Current Value',
    cell: ({row}) => `${row.original.currency} ${formatFinancialNumber(row.original.currentValue)}`,
  },
]

const CashView = () => {
  const {
    searchFilters,
    appliedFilters,
    page,
    setPage,
    handleFilterChange,
    searchRecords,
    clearFilters,
  } = useFinancialAssetFilters<PhysicalCashAssetFilters>()
  const { data, isLoading, isFetching } = useGetPhysicalCashAssets({...appliedFilters, page})

  const exportOptions: DownloadPaginatedExcelOptions<PhysicalCashSearchResponse> = {
    title: 'Cash Records',
    sheetName: 'Cash',
    fileName: 'cash-records.xlsx',
    pageSize: data?.size ?? 10,
    columns: [
      { header: 'ID', width: 38, getValue: (asset) => asset.id },
      { header: 'Asset ID', width: 38, getValue: (asset) => asset.assetId },
      { header: 'Asset Name', width: 28, getValue: (asset) => asset.assetName },
      { header: 'Currency', width: 12, getValue: (asset) => asset.currency },
      { header: 'Current Value', width: 20, getValue: (asset) => asset.currentValue },
    ],
    fetchPage: async (requestedPage, size) => {
      const response = await api.get<PaginatedResponse<PhysicalCashSearchResponse>>(
        API_ENDPOINTS.ASSETS.PROPERTIES.FINANCIAL.CASH,
        { params: { ...appliedFilters, page: requestedPage, size } }
      )
      return response.data
    },
  }

  const fields: FinancialAssetSearchField[] = [
    {kind: 'text', name: 'assetName', label: 'Asset Name', placeholder: 'Enter asset name', value: searchFilters.assetName ?? '', onChange: (value) => handleFilterChange('assetName', value)},
    {kind: 'text', name: 'currency', label: 'Currency', placeholder: 'e.g. USD', value: searchFilters.currency ?? '', onChange: (value) => handleFilterChange('currency', value)},
    {kind: 'number', name: 'minValue', label: 'Minimum Cash Value', placeholder: 'Minimum value', value: searchFilters.minValue ?? '', onChange: (value) => handleFilterChange('minValue', value)},
    {kind: 'number', name: 'maxValue', label: 'Maximum Cash Value', placeholder: 'Maximum value', value: searchFilters.maxValue ?? '', onChange: (value) => handleFilterChange('maxValue', value)},
  ]

  return (
    <FinancialAssetListView
      title='Cash'
      basePath='/assets/financial/cash'
      fields={fields}
      columns={columns}
      data={data}
      isLoading={isLoading}
      isFetching={isFetching}
      page={page}
      onPageChange={setPage}
      onSearch={searchRecords}
      onClear={clearFilters}
      exportOptions={exportOptions}
    />
  )
}

export default CashView
