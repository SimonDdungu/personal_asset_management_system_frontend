"use client"
import { BlueButton, GreenButton, TextSearchInput, WhiteButton } from '@/src/components/ui';
import NumberSearchInput from '@/src/components/ui/input/NumberSearchInput';
import AssetResultsLoadingSpinner from '@/src/components/ui/loading_state/AssetResultsLoadingSpinner';
import Pagination from '@/src/components/ui/pagination/Pagination';
import { API_ENDPOINTS } from '@/src/constants/endpoints/apiEndpoints';
import { useGetMachineryAssets } from '@/src/hooks/asset-properties/physical-assets/machinery/useMachinery';
import { MachinerySearchResponse } from '@/src/interfaces/asset_properties/physical/machineryTypes';
import { PaginatedResponse } from '@/src/interfaces/pagination/pagination-response';
import { MachineryAssetFilters } from '@/src/interfaces/search_filters/physical/machinery_SearchFilters';
import api from '@/src/lib/api';
import { CircleX, Download, Search } from 'lucide-react';
import { downloadPaginatedExcel } from '@/src/util/excel/downloadPaginatedExcel';
import { useState } from 'react';
import MachineryCard from './components/MachineryCard';

const MachineryView = () => {
    const [searchFilters, setSearchFilters] = useState<MachineryAssetFilters>({});
    const [appliedFilters, setAppliedFilters] = useState<MachineryAssetFilters>({});
    const [page, setPage] = useState(0);
    const { data, isLoading, isFetching } = useGetMachineryAssets({...appliedFilters, page});
    const [isExporting, setIsExporting] = useState(false);

    const handleFilterChange = (key: keyof MachineryAssetFilters, value: string | number | undefined) => {
      setSearchFilters((prev) => ({ ...prev, [key]: value }));
    };

    const searchRecords = () => {
      const cleanedFilters = Object.fromEntries(
        Object.entries(searchFilters).filter((entry) => {
          const value = entry[1];
          if (value === undefined || value === null) return false;
          if (typeof value === "string" && !value.trim()) return false;
          return true;
        })
      );

      setAppliedFilters(cleanedFilters);
    };

    const clearFilters = () => {
      if (Object.keys(searchFilters).length > 0) setSearchFilters({});
      if (Object.keys(appliedFilters).length > 0) setAppliedFilters({});
    };

    const downloadExcel = async () => {
      if (!data?.totalElements) return;

      setIsExporting(true);
      try {
        await downloadPaginatedExcel<MachinerySearchResponse>({
          title: 'Machinery Records',
          sheetName: 'Machinery Records',
          fileName: 'machinery-records.xlsx',
          pageSize: data.size,
          columns: [
            { header: 'ID', width: 38, getValue: (asset) => asset.id },
            { header: 'Asset ID', width: 38, getValue: (asset) => asset.assetId },
            { header: 'Asset Name', width: 28, getValue: (asset) => asset.assetName },
            { header: 'Brand', width: 20, getValue: (asset) => asset.brand },
            { header: 'Model', width: 20, getValue: (asset) => asset.model },
            { header: 'Material', width: 20, getValue: (asset) => asset.material },
            { header: 'Year', width: 12, getValue: (asset) => asset.year },
            { header: 'Currency', width: 12, getValue: (asset) => asset.currency },
            { header: 'Current Value', width: 18, getValue: (asset) => asset.currentValue },
          ],
          fetchPage: async (requestedPage, size) => {
            const response = await api.get<PaginatedResponse<MachinerySearchResponse>>(
              API_ENDPOINTS.ASSETS.PROPERTIES.PHYSICAL.MACHINERY,
              { params: { ...appliedFilters, page: requestedPage, size } }
            );
            return response.data;
          },
        });
      } catch (exportError) {
        console.error('Failed to download Machinery records as Excel.', exportError);
        window.alert('Unable to download Machinery records. Please try again.');
      } finally {
        setIsExporting(false);
      }
    };

  return (
    <div className='px-10 py-10'>
        <h1 className='mb-2 pb-2 border-b'>All Machinery</h1>

        <div className='mb-5 pt-2 pb-4 border-b'>
          <div className='mb-2 flex flex-row flex-wrap gap-x-5 items-center'>
              <TextSearchInput name="assetName" label="Asset Name" placeholder="Enter asset name" value={searchFilters.assetName ?? ""} onChange={(value) => handleFilterChange("assetName", value)} />
              <TextSearchInput name="brand" label="Brand" placeholder="Enter brand" value={searchFilters.brand ?? ""} onChange={(value) => handleFilterChange("brand", value)} />
              <TextSearchInput name="model" label="Model" placeholder="Enter model" value={searchFilters.model ?? ""} onChange={(value) => handleFilterChange("model", value)} />
              <TextSearchInput name="material" label="Material" placeholder="Enter material" value={searchFilters.material ?? ""} onChange={(value) => handleFilterChange("material", value)} />
              <NumberSearchInput name="minYear" label="Minimum Year" placeholder="Enter min year" value={searchFilters.minYear ?? ""} onChange={(value) => handleFilterChange("minYear", value)} />
              <NumberSearchInput name="maxYear" label="Maximum Year" placeholder="Enter max year" value={searchFilters.maxYear ?? ""} onChange={(value) => handleFilterChange("maxYear", value)} />
              <TextSearchInput name="currency" label="Currency" placeholder="e.g. USD" value={searchFilters.currency ?? ""} onChange={(value) => handleFilterChange("currency", value)} />
              <NumberSearchInput name="minValue" label="Minimum Machinery Value" placeholder="Minimum value" value={searchFilters.minValue ?? ""} onChange={(value) => handleFilterChange("minValue", value)} />
              <NumberSearchInput name="maxValue" label="Maximum Machinery Value" placeholder="Maximum value" value={searchFilters.maxValue ?? ""} onChange={(value) => handleFilterChange("maxValue", value)} />
          </div>

          <div className='flex items-center justify-between gap-x-5'>
            <span>Results: {data?.totalElements ?? "0"}</span>
            <div className='flex items-center gap-x-3'>
              <GreenButton
                label={isExporting ? 'Preparing Excel...' : 'Download as Excel'}
                icon={Download}
                onClick={downloadExcel}
                disabled={isLoading || isFetching || isExporting || !data?.totalElements}
                button
              />
              <BlueButton label='Search' icon={Search} onClick={searchRecords}/>
              <WhiteButton label='Clear' onClick={clearFilters}/>
            </div>
          </div>
        </div>

        <div className='pt-4 relative'>
          {isLoading || isFetching
            ?
            <AssetResultsLoadingSpinner />
            :
              ((data?.content?.length ?? 0) > 0 ?
                <div>
                  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-5'>
                        {data?.content?.map((asset) => (
                          <MachineryCard key={asset.id} {...asset}/>
                      ))}
                  </div>

                  <div className='mt-20'>
                    <Pagination page={data?.number ?? 0} totalPages={data?.totalPages ?? 0} first={data?.first ?? true} last={data?.last ?? true} onPageChange={setPage} />
                  </div>
                </div>
              :
                <div className='flex flex-col gap-y-2 items-center justify-center w-max mx-auto h-100'>
                  <CircleX />
                  <span className='text-sm text-center'>No results available</span>
                </div>
              )
          }
         </div>
    </div>
  )
}

export default MachineryView
