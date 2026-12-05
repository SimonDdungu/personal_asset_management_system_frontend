import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import {
  CreateLiabilityCollateralRequest,
  CreateLiabilityPaymentRequest,
  CreateLiabilityPaymentScheduleRequest,
  CreateLiabilityRequest,
  LiabilityCollateralResponse,
  LiabilityCollateralSearchResponse,
  LiabilityLargestResponse,
  LiabilityMonthlyTrend,
  LiabilityPaymentResponse,
  LiabilityPaymentScheduleResponse,
  LiabilityPaymentScheduleSearchResponse,
  LiabilityPaymentSearchResponse,
  LiabilityResponse,
  LiabilitySearchResponse,
  LiabilitySummaryResponse,
  UpdateLiabilityCollateralRequest,
  UpdateLiabilityPaymentScheduleRequest,
  UpdateLiabilityRequest,
} from "@/src/interfaces/liability/liabilityTypes";
import {
  LiabilityCollateralSearchFilter,
  LiabilityPaymentScheduleSearchFilter,
  LiabilityPaymentSearchFilter,
  LiabilitySearchFilter,
} from "@/src/interfaces/liability/liabilitySearchFilters";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import api from "@/src/lib/api";
import { logApiError } from "@/src/util/logApiError";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const endpoint = API_ENDPOINTS.LIABILITIES;
type LiabilityFilters = LiabilitySearchFilter & PaginationFilters;
type LiabilityPaymentFilters = LiabilityPaymentSearchFilter & PaginationFilters;
type LiabilityPaymentScheduleFilters = LiabilityPaymentScheduleSearchFilter & PaginationFilters;
type LiabilityCollateralFilters = LiabilityCollateralSearchFilter & PaginationFilters;

const isLiabilityLargestResponse = (value: unknown): value is LiabilityLargestResponse => {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.name === "string" && typeof item.total === "number";
};

const normalizeTopLiabilities = (payload: unknown): LiabilityLargestResponse[] => {
  const candidates: unknown[] = [payload];

  if (typeof payload === "object" && payload !== null) {
    const response = payload as Record<string, unknown>;
    candidates.push(
      response.data,
      response.topLiabilities,
      response.liabilities,
      response.items,
      response.results,
    );
  }

  for (const candidate of candidates) {
    if (Array.isArray(candidate) && candidate.every(isLiabilityLargestResponse)) {
      return candidate.filter(isLiabilityLargestResponse);
    }
  }

  throw new TypeError("Unexpected response format from the top liabilities endpoint.");
};

const invalidateLiabilityQueries = (queryClient: ReturnType<typeof useQueryClient>, id?: string) => {
  const invalidations = [
    queryClient.invalidateQueries({ queryKey: ["liabilities"] }),
    queryClient.invalidateQueries({ queryKey: ["liability-total"] }),
    queryClient.invalidateQueries({ queryKey: ["liability-monthly-trend"] }),
    queryClient.invalidateQueries({ queryKey: ["top-liabilities"] }),
    queryClient.invalidateQueries({ queryKey: ["networth"] }),
    queryClient.invalidateQueries({ queryKey: ["networth-monthly-trend"] }),
  ];

  if (id) {
    invalidations.push(queryClient.invalidateQueries({ queryKey: ["liability", id] }));
  }

  return Promise.all(invalidations);
};

export const useGetLiabilities = (filters?: LiabilityFilters) => {
  return useQuery({
    queryKey: ["liabilities", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PaginatedResponse<LiabilitySearchResponse>>(
          endpoint.BASE,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get liabilities", error);
        throw error;
      }
    },
  });
};

export const useGetLiability = (id: string) => {
  return useQuery({
    queryKey: ["liability", id],
    queryFn: async () => {
      try {
        const response = await api.get<LiabilityResponse>(`${endpoint.BASE}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Get liability", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};

export const useCreateLiability = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateLiabilityRequest) => {
      try {
        const response = await api.post<LiabilityResponse>(endpoint.BASE, data);
        return response.data;
      } catch (error) {
        logApiError("Create liability", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(["liability", data.id], data);
      await invalidateLiabilityQueries(queryClient);
    },
  });
};

export const useUpdateLiability = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateLiabilityRequest }) => {
      try {
        const response = await api.patch<LiabilityResponse>(`${endpoint.BASE}/${id}`, data);
        return response.data;
      } catch (error) {
        logApiError("Update liability", error);
        throw error;
      }
    },
    onSuccess: async (data, variables) => {
      queryClient.setQueryData(["liability", data.id], data);
      await invalidateLiabilityQueries(queryClient, variables.id);
    },
  });
};

export const useDeleteLiability = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await api.delete(`${endpoint.BASE}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Delete liability", error);
        throw error;
      }
    },
    onSuccess: async (_, id) => {
      await Promise.all([
        invalidateLiabilityQueries(queryClient, id),
        queryClient.invalidateQueries({ queryKey: ["liability-payments"] }),
        queryClient.invalidateQueries({ queryKey: ["liability-payment-schedules"] }),
        queryClient.invalidateQueries({ queryKey: ["liability-collateral"] }),
      ]);
    },
  });
};

export const useGetTotalLiabilities = () => {
  return useQuery({
    queryKey: ["liability-total"],
    queryFn: async () => {
      try {
        const response = await api.get<LiabilitySummaryResponse[]>(endpoint.TOTAL);
        return response.data;
      } catch (error) {
        logApiError("Get liability total", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
};

export const useGetLiabilityMonthlyTrend = (year?: number) => {
  return useQuery({
    queryKey: ["liability-monthly-trend", year],
    queryFn: async () => {
      try {
        const response = await api.get<LiabilityMonthlyTrend[]>(endpoint.MONTHLY_TREND, {
          params: year === undefined ? undefined : { year },
        });
        return response.data;
      } catch (error) {
        logApiError("Get liability monthly trend", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
};

export const useGetTopLiabilities = () => {
  return useQuery({
    queryKey: ["top-liabilities"],
    queryFn: async () => {
      try {
        const response = await api.get<unknown>(endpoint.TOP_LIABILITIES);
        return normalizeTopLiabilities(response.data);
      } catch (error) {
        logApiError("Get top liabilities", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
};

export const useGetLiabilityPayments = (filters?: LiabilityPaymentFilters) => {
  return useQuery({
    queryKey: ["liability-payments", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PaginatedResponse<LiabilityPaymentSearchResponse>>(
          endpoint.PAYMENTS,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get liability payments", error);
        throw error;
      }
    },
  });
};

export const useGetLiabilityPayment = (id: string) => {
  return useQuery({
    queryKey: ["liability-payment", id],
    queryFn: async () => {
      try {
        const response = await api.get<LiabilityPaymentResponse>(`${endpoint.PAYMENTS}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Get liability payment", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};

export const useCreateLiabilityPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateLiabilityPaymentRequest) => {
      try {
        const response = await api.post<LiabilityPaymentResponse>(endpoint.PAYMENTS, data);
        return response.data;
      } catch (error) {
        logApiError("Create liability payment", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["liability-payment", data.id] }),
        queryClient.invalidateQueries({ queryKey: ["liability-payments"] }),
        invalidateLiabilityQueries(queryClient, data.liabilityId),
      ]);
    },
  });
};

export const useDeleteLiabilityPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await api.delete(`${endpoint.PAYMENTS}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Delete liability payment", error);
        throw error;
      }
    },
    onSuccess: async (_, id) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["liability-payment", id] }),
        queryClient.invalidateQueries({ queryKey: ["liability-payments"] }),
        invalidateLiabilityQueries(queryClient),
      ]);
    },
  });
};

export const useGetLiabilityPaymentSchedules = (filters?: LiabilityPaymentScheduleFilters) => {
  return useQuery({
    queryKey: ["liability-payment-schedules", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PaginatedResponse<LiabilityPaymentScheduleSearchResponse>>(
          endpoint.PAYMENT_SCHEDULE,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get liability payment schedules", error);
        throw error;
      }
    },
  });
};

export const useGetLiabilityPaymentSchedule = (id: string) => {
  return useQuery({
    queryKey: ["liability-payment-schedule", id],
    queryFn: async () => {
      try {
        const response = await api.get<LiabilityPaymentScheduleResponse>(
          `${endpoint.PAYMENT_SCHEDULE}/${id}`,
        );
        return response.data;
      } catch (error) {
        logApiError("Get liability payment schedule", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};

export const useCreateLiabilityPaymentSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateLiabilityPaymentScheduleRequest) => {
      try {
        const response = await api.post<LiabilityPaymentScheduleResponse>(
          endpoint.PAYMENT_SCHEDULE,
          data,
        );
        return response.data;
      } catch (error) {
        logApiError("Create liability payment schedule", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(["liability-payment-schedule", data.id], data);
      await queryClient.invalidateQueries({ queryKey: ["liability-payment-schedules"] });
    },
  });
};

export const useUpdateLiabilityPaymentSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: {
      id: string;
      data: UpdateLiabilityPaymentScheduleRequest;
    }) => {
      try {
        const response = await api.patch<LiabilityPaymentScheduleResponse>(
          `${endpoint.PAYMENT_SCHEDULE}/${id}`,
          data,
        );
        return response.data;
      } catch (error) {
        logApiError("Update liability payment schedule", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(["liability-payment-schedule", data.id], data);
      await queryClient.invalidateQueries({ queryKey: ["liability-payment-schedules"] });
    },
  });
};

export const useDeleteLiabilityPaymentSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await api.delete(`${endpoint.PAYMENT_SCHEDULE}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Delete liability payment schedule", error);
        throw error;
      }
    },
    onSuccess: async (_, id) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["liability-payment-schedule", id] }),
        queryClient.invalidateQueries({ queryKey: ["liability-payment-schedules"] }),
      ]);
    },
  });
};

export const useGetLiabilityCollateral = (filters?: LiabilityCollateralFilters) => {
  return useQuery({
    queryKey: ["liability-collateral", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PaginatedResponse<LiabilityCollateralSearchResponse>>(
          endpoint.COLLATERAL,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get liability collateral", error);
        throw error;
      }
    },
  });
};

export const useGetLiabilityCollateralItem = (id: string) => {
  return useQuery({
    queryKey: ["liability-collateral-item", id],
    queryFn: async () => {
      try {
        const response = await api.get<LiabilityCollateralResponse>(
          `${endpoint.COLLATERAL}/${id}`,
        );
        return response.data;
      } catch (error) {
        logApiError("Get liability collateral", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};

export const useCreateLiabilityCollateral = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateLiabilityCollateralRequest) => {
      try {
        const response = await api.post<LiabilityCollateralResponse>(endpoint.COLLATERAL, data);
        return response.data;
      } catch (error) {
        logApiError("Create liability collateral", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(["liability-collateral-item", data.id], data);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["liability-collateral"] }),
        queryClient.invalidateQueries({ queryKey: ["liability-collateral-total"] }),
      ]);
    },
  });
};

export const useUpdateLiabilityCollateral = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: {
      id: string;
      data: UpdateLiabilityCollateralRequest;
    }) => {
      try {
        const response = await api.patch<LiabilityCollateralResponse>(
          `${endpoint.COLLATERAL}/${id}`,
          data,
        );
        return response.data;
      } catch (error) {
        logApiError("Update liability collateral", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(["liability-collateral-item", data.id], data);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["liability-collateral"] }),
        queryClient.invalidateQueries({ queryKey: ["liability-collateral-total"] }),
      ]);
    },
  });
};

export const useDeleteLiabilityCollateral = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await api.delete(`${endpoint.COLLATERAL}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Delete liability collateral", error);
        throw error;
      }
    },
    onSuccess: async (_, id) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["liability-collateral-item", id] }),
        queryClient.invalidateQueries({ queryKey: ["liability-collateral"] }),
        queryClient.invalidateQueries({ queryKey: ["liability-collateral-total"] }),
      ]);
    },
  });
};

export const useGetTotalLiabilityCollateralEstimate = () => {
  return useQuery({
    queryKey: ["liability-collateral-total"],
    queryFn: async () => {
      try {
        const response = await api.get<number>(endpoint.COLLATERAL_TOTAL);
        return response.data;
      } catch (error) {
        logApiError("Get liability collateral total", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
};
