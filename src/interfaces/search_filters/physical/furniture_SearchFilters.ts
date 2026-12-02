import { PaginationFilters } from "../../pagination/paginationFilters";

export interface FurnitureSearchFilter {
  assetName?: string;
  brand?: string;
  material?: string;
  description?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface FurnitureAssetFilters extends FurnitureSearchFilter, PaginationFilters {}