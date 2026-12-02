import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import {
  CreateNotificationRequest,
  NotificationResponse,
  NotificationSearchFilter,
  NotificationSearchResponse,
  UpdateNotificationRequest,
} from "@/src/interfaces/notification/notificationTypes";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import { PaginatedResponse } from "@/src/interfaces/pagination/pagination-response";
import api from "@/src/lib/api";
import { logApiError } from "@/src/util/logApiError";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const endpoint = API_ENDPOINTS.NOTIFICATIONS.BASE;
type NotificationFilters = NotificationSearchFilter & PaginationFilters;

export const useGetNotifications = (filters?: NotificationFilters) => {
  return useQuery({
    queryKey: ["notifications", filters],
    queryFn: async () => {
      try {
        const response = await api.get<PaginatedResponse<NotificationSearchResponse>>(
          endpoint,
          { params: { ...filters } },
        );
        return response.data;
      } catch (error) {
        logApiError("Get notifications", error);
        throw error;
      }
    },
  });
};

export const useGetNotification = (id: string) => {
  return useQuery({
    queryKey: ["notification", id],
    queryFn: async () => {
      try {
        const response = await api.get<NotificationResponse>(`${endpoint}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Get notification", error);
        throw error;
      }
    },
    enabled: !!id,
  });
};

export const useCreateNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateNotificationRequest) => {
      try {
        const response = await api.post<NotificationResponse>(endpoint, data);
        return response.data;
      } catch (error) {
        logApiError("Create notification", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(["notification", data.id], data);
      await queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

export const useUpdateNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateNotificationRequest }) => {
      try {
        const response = await api.patch<NotificationResponse>(`${endpoint}/${id}`, data);
        return response.data;
      } catch (error) {
        logApiError("Update notification", error);
        throw error;
      }
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(["notification", data.id], data);
      await queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await api.delete(`${endpoint}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Delete notification", error);
        throw error;
      }
    },
    onSuccess: async (_, id) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["notification", id] }),
        queryClient.invalidateQueries({ queryKey: ["notifications"] }),
      ]);
    },
  });
};
