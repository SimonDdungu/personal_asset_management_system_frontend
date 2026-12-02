import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import { NetworthResponse } from "@/src/interfaces/networth/networthTypes";
import { PortfolioMonthlyTrends } from "@/src/interfaces/metrics/metricsTypes";
import api from "@/src/lib/api";
import { logApiError } from "@/src/util/logApiError";
import { useQuery } from "@tanstack/react-query";

export const useGetNetworth = () => {
  return useQuery({
    queryKey: ["networth"],
    queryFn: async () => {
      try {
        const response = await api.get<NetworthResponse[]>(API_ENDPOINTS.NETWORTH.BASE);
        return response.data;
      } catch (error) {
        logApiError("Get net worth", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
};

export const useGetNetworthMonthlyTrend = (filters?: { year?: number; currency?: string }) => {
  return useQuery({
    queryKey: ["networth-monthly-trend", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PortfolioMonthlyTrends[]>(
          API_ENDPOINTS.NETWORTH.MONTHLY_TREND,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get net worth monthly trend", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
};
