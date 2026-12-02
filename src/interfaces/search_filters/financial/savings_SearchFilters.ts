import { PaginationFilters } from "../../pagination/paginationFilters";

export interface SavingsSearchFilter {
  assetName?: string;
  institution?: string;
  accountNumber?: string;
  minInterestRate?: number;
  maxInterestRate?: number;
  minMaturityDate?: string;
  maxMaturityDate?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface SavingsAssetFilters extends SavingsSearchFilter, PaginationFilters {}