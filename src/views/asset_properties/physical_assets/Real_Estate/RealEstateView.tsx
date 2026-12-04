"use client"
import { BlueButton, TextSearchInput, WhiteButton } from '@/src/components/ui';
import NumberSearchInput from '@/src/components/ui/input/NumberSearchInput';
import AssetResultsLoadingSpinner from '@/src/components/ui/loading_state/AssetResultsLoadingSpinner';
import Pagination from '@/src/components/ui/pagination/Pagination';
import { API_ENDPOINTS } from '@/src/constants/endpoints/apiEndpoints';
import { propertySizeUnitLabels } from '@/src/constants/symbols/propertySizeUnitLabels';
import { useGetRealEstateAssets } from '@/src/hooks/asset-properties/physical-assets/real_estate/useRealEstate';
import { RealEstateSearchResponse } from '@/src/interfaces/asset_properties/physical/realEstateTypes';
import { PaginatedResponse } from '@/src/interfaces/pagination/pagination-response';
import { RealEstateAssetFilters } from '@/src/interfaces/search_filters/physical/realEstate_SearchFilters';
import api from '@/src/lib/api';
import { CircleX, Download, Search } from 'lucide-react';
import ExcelJS from 'exceljs';
import { useState } from 'react';
import RealEstateCard from './components/RealEstateCard';


const RealEstateView = () => {
  const [searchFilters, setSearchFilters] = useState<RealEstateAssetFilters>({});
  const [appliedFilters, setAppliedFilters] = useState<RealEstateAssetFilters>({});
  const [page, setPage] = useState(0);
  const { data, isLoading, isError, error, refetch } = useGetRealEstateAssets({...appliedFilters, page});
  const [isExporting, setIsExporting] = useState(false);

    const handleFilterChange = (key: keyof RealEstateAssetFilters, value: any) => {
      setSearchFilters((prev) => ({ ...prev, [key]: value }));
    };

    const searchRecords = () => {
      const cleanedFilters = Object.fromEntries(
        Object.entries(searchFilters).filter(([_, value]) => {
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
        const firstPage = await api.get<PaginatedResponse<RealEstateSearchResponse>>(
          API_ENDPOINTS.ASSETS.PROPERTIES.PHYSICAL.REAL_ESTATE,
          { params: { ...appliedFilters, page: 0, size: data.size } }
        );
        const assets = [...firstPage.data.content];

        for (let currentPage = 1; currentPage < firstPage.data.totalPages; currentPage += 1) {
          const response = await api.get<PaginatedResponse<RealEstateSearchResponse>>(
            API_ENDPOINTS.ASSETS.PROPERTIES.PHYSICAL.REAL_ESTATE,
            { params: { ...appliedFilters, page: currentPage, size: firstPage.data.size } }
          );
          assets.push(...response.data.content);
        }

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Real Estate Records');
        type ExportColumnKey = Exclude<keyof RealEstateSearchResponse, 'image'>;
        const columns: { header: string; key: ExportColumnKey; width: number }[] = [
          { header: 'ID', key: 'id', width: 38 },
          { header: 'Asset ID', key: 'assetId', width: 38 },
          { header: 'Asset Name', key: 'assetName', width: 28 },
          { header: 'Address', key: 'address', width: 36 },
          { header: 'Bedrooms', key: 'numberBedrooms', width: 12 },
          { header: 'Bathrooms', key: 'numberBathrooms', width: 12 },
          { header: 'Units', key: 'numberUnits', width: 12 },
          { header: 'Property Size', key: 'propertySize', width: 16 },
          { header: 'Property Size Unit', key: 'propertySizeUnit', width: 20 },
          { header: 'Currency', key: 'currency', width: 12 },
          { header: 'Current Value', key: 'currentValue', width: 18 },
        ];

        worksheet.addRow(['Real Estate Records']);
        worksheet.mergeCells(1, 1, 1, columns.length);
        worksheet.getCell(1, 1).font = { bold: true, size: 16 };
        worksheet.getCell(1, 1).alignment = { horizontal: 'center' };
        worksheet.addRow(columns.map(({ header }) => header));

        const headerRow = worksheet.getRow(2);
        headerRow.font = { bold: true };
        headerRow.alignment = { horizontal: 'center' };
        worksheet.autoFilter = {
          from: { row: 2, column: 1 },
          to: { row: 2, column: columns.length },
        };
        worksheet.views = [{ state: 'frozen', ySplit: 2 }];
        worksheet.columns = columns.map(({ key, width }) => ({ key, width }));
        assets.forEach((asset) => {
          worksheet.addRow(columns.map(({ key }) => (
            key === 'propertySizeUnit'
              ? asset.propertySizeUnit ? propertySizeUnitLabels[asset.propertySizeUnit] ?? asset.propertySizeUnit : ''
              : asset[key] ?? ''
          )));
        });

        const buffer = await workbook.xlsx.writeBuffer();
        const file = new Blob([buffer], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'real-estate-records.xlsx';
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
      } catch (exportError) {
        console.error('Failed to download Real Estate records as Excel.', exportError);
        window.alert('Unable to download Real Estate records. Please try again.');
      } finally {
        setIsExporting(false);
      }
    };


  return (
    <div className='px-10 pt-10 pb-20 bg-gray-100'>
       <h1 className='mb-2 pb-2 border-b'>Real Estate Assets</h1>
        <div className='mb-5 pt-2 pb-4 border-b'>
          <div className='mb-2 flex flex-row flex-wrap gap-x-5 items-center'>
              <TextSearchInput name="assetName" label="Asset Name" placeholder="Enter asset name" value={searchFilters.assetName ?? ""} onChange={(value) => handleFilterChange("assetName", value)} />
              <TextSearchInput name="address" label="Address" placeholder="Enter address" value={searchFilters.address ?? ""} onChange={(value) => handleFilterChange("address", value)} />

              <NumberSearchInput name="minNumberBedrooms" label="Minimum Bedrooms" placeholder="Minimum bedrooms" value={searchFilters.minNumberBedrooms ?? ""} onChange={(value) => handleFilterChange("minNumberBedrooms", value)} />
              <NumberSearchInput name="maxNumberBedrooms" label="Maximum Bedrooms" placeholder="Maximum bedrooms" value={searchFilters.maxNumberBedrooms ?? ""} onChange={(value) => handleFilterChange("maxNumberBedrooms", value)} />

              <NumberSearchInput name="minNumberBathrooms" label="Minimum Bathrooms" placeholder="Minimum bathrooms" value={searchFilters.minNumberBathrooms ?? ""} onChange={(value) => handleFilterChange("minNumberBathrooms", value)} />
              <NumberSearchInput name="maxNumberBathrooms" label="Maximum Bathrooms" placeholder="Maximum bathrooms" value={searchFilters.maxNumberBathrooms ?? ""} onChange={(value) => handleFilterChange("maxNumberBathrooms", value)} />

              <NumberSearchInput name="minNumberUnits" label="Minimum Units" placeholder="Minimum units" value={searchFilters.minNumberUnits ?? ""} onChange={(value) => handleFilterChange("minNumberUnits", value)} />
              <NumberSearchInput name="maxNumberUnits" label="Maximum Units" placeholder="Maximum units" value={searchFilters.maxNumberUnits ?? ""} onChange={(value) => handleFilterChange("maxNumberUnits", value)} />

              <NumberSearchInput name="minPropertySize" label="Minimum Property Size" placeholder="Minimum size" value={searchFilters.minPropertySize ?? ""} onChange={(value) => handleFilterChange("minPropertySize", value)} />
              <NumberSearchInput name="maxPropertySize" label="Maximum Property Size" placeholder="Maximum size" value={searchFilters.maxPropertySize ?? ""} onChange={(value) => handleFilterChange("maxPropertySize", value)} />

              <TextSearchInput name="propertySizeUnit" label="Property Size Unit" placeholder="e.g. SQUARE_METERS" value={searchFilters.propertySizeUnit ?? ""} onChange={(value) => handleFilterChange("propertySizeUnit", value)} />

              <TextSearchInput name="constructionCostCurrency" label="Construction Cost Currency" placeholder="e.g. USD" value={searchFilters.constructionCostCurrency ?? ""} onChange={(value) => handleFilterChange("constructionCostCurrency", value)} />
              <NumberSearchInput name="minConstructionCost" label="Minimum Construction Cost" placeholder="Minimum construction cost" value={searchFilters.minConstructionCost ?? ""} onChange={(value) => handleFilterChange("minConstructionCost", value)} />
              <NumberSearchInput name="maxConstructionCost" label="Maximum Construction Cost" placeholder="Maximum construction cost" value={searchFilters.maxConstructionCost ?? ""} onChange={(value) => handleFilterChange("maxConstructionCost", value)} />

              <TextSearchInput name="minConstructionCompletionDate" label="Completion Date From" placeholder="YYYY-MM-DD" value={searchFilters.minConstructionCompletionDate ?? ""} onChange={(value) => handleFilterChange("minConstructionCompletionDate", value)} />
              <TextSearchInput name="maxConstructionCompletionDate" label="Completion Date To" placeholder="YYYY-MM-DD" value={searchFilters.maxConstructionCompletionDate ?? ""} onChange={(value) => handleFilterChange("maxConstructionCompletionDate", value)} />

              <TextSearchInput name="rentalIncomeCurrency" label="Rental Income Currency" placeholder="e.g. USD" value={searchFilters.rentalIncomeCurrency ?? ""} onChange={(value) => handleFilterChange("rentalIncomeCurrency", value)} />
              <NumberSearchInput name="minRentalIncome" label="Minimum Rental Income" placeholder="Minimum rental income" value={searchFilters.minRentalIncome ?? ""} onChange={(value) => handleFilterChange("minRentalIncome", value)} />
              <NumberSearchInput name="maxRentalIncome" label="Maximum Rental Income" placeholder="Maximum rental income" value={searchFilters.maxRentalIncome ?? ""} onChange={(value) => handleFilterChange("maxRentalIncome", value)} />

              <TextSearchInput name="currency" label="Property Value Currency" placeholder="e.g. USD" value={searchFilters.currency ?? ""} onChange={(value) => handleFilterChange("currency", value)} />
              <NumberSearchInput name="minValue" label="Minimum Property Value" placeholder="Minimum value" value={searchFilters.minValue ?? ""} onChange={(value) => handleFilterChange("minValue", value)} />
              <NumberSearchInput name="maxValue" label="Maximum Property Value" placeholder="Maximum value" value={searchFilters.maxValue ?? ""} onChange={(value) => handleFilterChange("maxValue", value)} />

          </div>

          <div className='flex items-center justify-between gap-x-5'>
            <span>Results: {data?.totalElements ?? "0"}</span>
            <div className='flex items-center gap-x-3'>
              <WhiteButton
                label={isExporting ? 'Preparing Excel...' : 'Download as Excel'}
                icon={Download}
                onClick={downloadExcel}
                disabled={isLoading || isExporting || !data?.totalElements}
                button
              />
              <BlueButton label='Search' icon={Search} onClick={searchRecords}/>
              <WhiteButton label='Clear' onClick={clearFilters}/>
            </div>
          </div>
        </div>

        <div className='pt-4 relative'>
          {isLoading 
            ? 
            <AssetResultsLoadingSpinner />
            : 
              ((data?.content?.length ?? 0) > 0 ?
                <div>
                  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-5'>
                        {data?.content?.map((asset: any) => (
                          <RealEstateCard key={asset.id} id={asset.id} assetId={asset.id} assetName={asset.assetName} image={asset.image} currency={asset.currency} currentValue={asset.currentValue}
                          address={asset.address} numberBedrooms={asset?.numberBedrooms} numberBathrooms={asset?.numberBathrooms} propertySize={asset?.propertySize} propertySizeUnit={asset.propertySizeUnit}
                          />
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

export default RealEstateView