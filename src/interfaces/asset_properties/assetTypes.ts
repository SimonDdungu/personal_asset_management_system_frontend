export interface CreateAssetsRequest {
    name: string;
    description?: string | null;
    assetCategory: string;
    acquisition: string;
    currency: string;
    currentValue: number;
}

export interface UpdateAssetsRequest {
    name?: string;
    description?: string | null;
    assetCategory?: string;
    acquisition?: string;
    currency?: string;
    currentValue?: number | null;
}

export interface AssetsResponse {
    id: string;
    name: string;
    assetType: string;
    assetCategoryName: string;
    acquisitionName: string;
    description?: string;
    currency: string;
    currentValue: number;
    currentValueUpdatedAt: string;
    createdAt: string;
    updatedAt: string;
}

export interface AssetTypeResponse {
    id: string;
    name: string;
    description?: string;
}

export interface AssetCategoryResponse {
    assetTypeId: string;
    assetTypeName: string;
    name: string;
    description?: string;
}

export interface AssetSearchFilter {
    name?: string;
    assetCategoryId?: string;
    acquisitionId?: string;
    currency?: string;
    minValue?: number;
    maxValue?: number;
    currentValueUpdatedAt?: string;
}

export interface CreateAssetValuationHistoryRequest {
    assetId: string;
    value: number;
}

export interface AssetValuationHistoryResponse {
    id: string;
    assetId: string;
    assetName: string;
    currency: string;
    value: number;
    recordedAt: string;
}

export interface AssetValuationHistorySearchFilter {
    assetId?: string;
    currency?: string;
    minValue?: number;
    maxValue?: number;
    recordedAfter?: string;
    recordedBefore?: string;
}

export interface AssetValuationHistorySearchResponse {
    id: string;
    assetId: string;
    assetName: string;
    currency: string;
    value: number;
    recordedAt: string;
}