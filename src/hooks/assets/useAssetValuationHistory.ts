import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import {
  AssetValuationHistoryResponse,
  AssetValuationHistorySearchFilter,
  AssetValuationHistorySearchResponse,
  CreateAssetValuationHistoryRequest,
} from "@/src/interfaces/asset_properties/assetTypes";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import api from "@/src/lib/api";
import { logApiError } from "@/src/util/logApiError";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const endpoint = API_ENDPOINTS.ASSETS_VALUATION.BASE;
type AssetValuationHistoryFilters = AssetValuationHistorySearchFilter & PaginationFilters;

export const useGetAssetValuationHistories = (filters?: AssetValuationHistoryFilters) => {
  return useQuery({
    queryKey: ["asset-valuation-histories", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PaginatedResponse<AssetValuationHistorySearchResponse>>(
          endpoint,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get asset valuation histories", error);
        throw error;
      }
    },
  });
};

export const useGetAssetValuationHistory = (id: string) => {
  return useQuery({
    queryKey: ["asset-valuation-history", id],
    queryFn: async () => {
      try {
        const response = await api.get<AssetValuationHistoryResponse>(`${endpoint}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Get asset valuation history", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};

export const useCreateAssetValuationHistory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateAssetValuationHistoryRequest) => {
      try {
        const response = await api.post<AssetValuationHistoryResponse>(endpoint, data);
        return response.data;
      } catch (error) {
        logApiError("Create asset valuation history", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["asset-valuation-histories"] }),
        queryClient.invalidateQueries({ queryKey: ["asset-valuation-history", data.id] }),
        queryClient.invalidateQueries({ queryKey: ["asset", data.assetId] }),
      ]);
    },
  });
};

export const useDeleteAssetValuationHistory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await api.delete(`${endpoint}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Delete asset valuation history", error);
        throw error;
      }
    },
    onSuccess: async (_, id) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["asset-valuation-histories"] }),
        queryClient.invalidateQueries({ queryKey: ["asset-valuation-history", id] }),
      ]);
    },
  });
};
