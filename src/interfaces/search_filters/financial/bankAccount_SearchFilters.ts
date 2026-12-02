import { PaginationFilters } from "../../pagination/paginationFilters";

export interface BankAccountSearchFilter {
  assetName?: string;
  bank?: string;
  bankAccountNumber?: string;
  minInterestRate?: number;
  maxInterestRate?: number;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface BankAccountAssetFilters extends BankAccountSearchFilter, PaginationFilters {
  minPreviousBalance?: number;
  maxPreviousBalance?: number;
}