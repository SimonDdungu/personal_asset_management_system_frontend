import { PaginationFilters } from "../../pagination/paginationFilters";

export interface PhysicalCashSearchFilter {
  assetName?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface PhysicalCashAssetFilters extends PhysicalCashSearchFilter, PaginationFilters {}