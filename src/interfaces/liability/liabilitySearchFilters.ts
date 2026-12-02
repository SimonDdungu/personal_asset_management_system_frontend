import { PaginationFilters } from "../pagination/paginationFilters";

export interface LiabilitySearchFilter {
    creditor?: string;
    category?: string;
    currency?: string;
    minOriginalAmount?: number;
    maxOriginalAmount?: number;
    minOutstandingAmount?: number;
    maxOutstandingAmount?: number;
    secured?: boolean;
    minInterestRate?: number;
    maxInterestRate?: number;
    minStartDate?: string;
    maxStartDate?: string;
    minMaturityDate?: string;
    maxMaturityDate?: string;
}

export interface LiabilityCollateralSearchFilter {
    liabilityId?: string;
    name?: string;
    currency?: string;
    minEstimatedValue?: number;
    maxEstimatedValue?: number;
}

export interface LiabilityPaymentSearchFilter {
    liabilityId?: string;
    paymentScheduleId?: string;
    minPaymentDate?: string;
    maxPaymentDate?: string;
    minAmountPaid?: number;
    maxAmountPaid?: number;
    reference?: string;
}

export interface LiabilityPaymentScheduleSearchFilter {
    liabilityId?: string;
    frequency?: string;
    active?: boolean;
    minDueDate?: string;
    maxDueDate?: string;
    minInstalmentAmount?: number;
    maxInstalmentAmount?: number;
}

export interface LiabilityValuationHistorySearchFilter {
    liabilityId?: string;
    currency?: string;
    minOutstandingAmount?: number;
    maxOutstandingAmount?: number;
    recordedAfter?: string;
    recordedBefore?: string;
}

export interface LiabilityAssetFilters extends PaginationFilters {
    assetName?: string;
    creditor?: string;
    minDueDate?: string;
    maxDueDate?: string;
    currency?: string;
    minValue?: number;
    maxValue?: number;
}
