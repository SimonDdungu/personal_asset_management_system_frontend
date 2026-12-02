import { PaginationFilters } from "../../pagination/paginationFilters";

export interface LandSearchFilter {
  assetName?: string;
  address?: string;
  description?: string;
  plotNumber?: string;
  minLandSize?: number;
  maxLandSize?: number;
  landSizeUnit?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface LandAssetFilters extends LandSearchFilter, PaginationFilters {}