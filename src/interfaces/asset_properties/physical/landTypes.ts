import { AssetDocumentUploadResponse } from "../asset_files/assetDocumentTypes";
import { AssetImageResponse, AssetImageUploadResponse } from "../asset_files/assetImageTypes";

export interface CreateLandRequest {
    address: string;
    plotNumber: string;
    landSize: number;
    landSizeUnit: string;
}

export interface UpdateLandRequest {
    address?: string;
    plotNumber?: string;
    landSize?: number | null;
    landSizeUnit?: string;
}

export interface LandResponse {
    id: string;
    assetId: string;
    assetName: string;
    acquisition: string;
    assetType: string;
    assetCategory: string;
    description?: string;
    address: string;
    plotNumber: string;
    landSize: number;
    landSizeUnit: string;
    currency: string;
    currentValue: number;
    currentValueUpdatedAt: string;
    images?: AssetImageUploadResponse[];
    documents?: AssetDocumentUploadResponse[];
    createdAt: string;
    updatedAt: string;
}

export interface LandSearchResponse {
    id: string;
    assetId: string;
    assetName: string;
    address: string;
    plotNumber: string;
    landSize: number;
    landSizeUnit: string;
    image?: AssetImageResponse;
    currency: string;
    currentValue: number;
}