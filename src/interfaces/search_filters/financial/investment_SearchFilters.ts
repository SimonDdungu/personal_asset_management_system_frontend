import { PaginationFilters } from "../../pagination/paginationFilters";

export interface InvestmentSearchFilter {
  assetName?: string;
  minQuantity?: number;
  maxQuantity?: number;
  institution?: string;
  minInterestRate?: number;
  maxInterestRate?: number;
  referenceNumber?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface InvestmentAssetFilters extends InvestmentSearchFilter, PaginationFilters {}