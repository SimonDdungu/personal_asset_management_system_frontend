import { PaginationFilters } from "../../pagination/paginationFilters";

export interface ElectronicSearchFilter {
  assetName?: string;
  brand?: string;
  model?: string;
  serialNumber?: string;
  color?: string;
  minYear?: number;
  maxYear?: number;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface ElectronicsAssetFilters extends ElectronicSearchFilter, PaginationFilters {}