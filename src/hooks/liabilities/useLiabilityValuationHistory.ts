import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import {
  LiabilityValuationHistoryResponse,
  LiabilityValuationHistorySearchResponse,
} from "@/src/interfaces/liability/liabilityTypes";
import { LiabilityValuationHistorySearchFilter } from "@/src/interfaces/liability/liabilitySearchFilters";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import api from "@/src/lib/api";
import { logApiError } from "@/src/util/logApiError";
import { useQuery } from "@tanstack/react-query";

const endpoint = API_ENDPOINTS.LIABILITIES.VALUATION_HISTORY;
type LiabilityValuationHistoryFilters = LiabilityValuationHistorySearchFilter & PaginationFilters;

export const useGetLiabilityValuationHistories = (filters?: LiabilityValuationHistoryFilters) => {
  return useQuery({
    queryKey: ["liability-valuation-histories", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PaginatedResponse<LiabilityValuationHistorySearchResponse>>(
          endpoint,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get liability valuation histories", error);
        throw error;
      }
    },
  });
};

export const useGetLiabilityValuationHistory = (id: string) => {
  return useQuery({
    queryKey: ["liability-valuation-history", id],
    queryFn: async () => {
      try {
        const response = await api.get<LiabilityValuationHistoryResponse>(`${endpoint}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Get liability valuation history", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};
