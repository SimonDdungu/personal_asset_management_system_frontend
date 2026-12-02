import { PaginationFilters } from "../../pagination/paginationFilters";

export interface RetirementFundSearchFilter {
  assetName?: string;
  provider?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface RetirementFundAssetFilters extends RetirementFundSearchFilter, PaginationFilters {}