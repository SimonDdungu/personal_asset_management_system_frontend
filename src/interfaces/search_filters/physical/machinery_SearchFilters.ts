import { PaginationFilters } from "../../pagination/paginationFilters";

export interface MachinerySearchFilter {
  assetName?: string;
  brand?: string;
  model?: string;
  material?: string;
  minYear?: number;
  maxYear?: number;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface MachineryAssetFilters extends MachinerySearchFilter, PaginationFilters {}