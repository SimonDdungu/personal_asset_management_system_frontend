import { PaginationFilters } from "../../pagination/paginationFilters";

export interface VehicleSearchFilter {
  assetName?: string;
  make?: string;
  model?: string;
  minYear?: number;
  maxYear?: number;
  color?: string;
  minMileage?: number;
  maxMileage?: number;
  registrationNumber?: string;
  vin?: string;
  currency?: string;
  minValue?: number;
  maxValue?: number;
}

export interface VehicleAssetFilters extends VehicleSearchFilter, PaginationFilters {}