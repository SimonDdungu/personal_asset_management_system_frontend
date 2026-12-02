import { PaginationFilters } from "../../pagination/paginationFilters";

export interface InsuranceSearchFilter {
  assetName?: string;
  provider?: string;
  minPremiumAmount?: number;
  maxPremiumAmount?: number;
  premiumFrequency?: string;
  minStartDate?: string;
  maxStartDate?: string;
  minEndDate?: string;
  maxEndDate?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface InsuranceAssetFilters extends InsuranceSearchFilter, PaginationFilters {}