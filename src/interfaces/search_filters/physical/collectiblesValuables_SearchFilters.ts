import { PaginationFilters } from "../../pagination/paginationFilters";

export interface CollectiblesValuablesSearchFilter {
  assetName?: string;
  creator?: string;
  serialNumber?: string;
  material?: string;
  minYear?: number;
  maxYear?: number;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface CollectiblesValuablesAssetFilters extends CollectiblesValuablesSearchFilter, PaginationFilters {}