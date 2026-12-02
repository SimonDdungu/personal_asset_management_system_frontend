import { PaginationFilters } from "../../pagination/paginationFilters";

export interface StocksSearchFilter {
  assetName?: string;
  tickerSymbol?: string;
  minNumberShares?: number;
  maxNumberShares?: number;
  brokerage?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface StocksAssetFilters extends StocksSearchFilter, PaginationFilters {}