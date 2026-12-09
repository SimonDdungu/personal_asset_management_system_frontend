import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";
import { ASSET_CACHE_QUERY_KEYS } from "@/src/constants/react_query/category_keys";
import { AssetsResponse, UpdateAssetsRequest } from "@/src/interfaces/asset_properties/assetTypes";
import { AssetFilters } from "@/src/interfaces/search_filters/assets_SearchFilters";
import api from "@/src/lib/api";
import { logApiError } from "@/src/util/logApiError";
import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const ASSET_QUERY_KEYS = [
  ["all_assets"],
  ["realestate-assets"],
  ["realestate-asset"],
  ["electronic-assets"],
  ["electronic-asset"],
  ["vehicle-assets"],
  ["vehicle-asset"],
  ["furniture-assets"],
  ["furniture-asset"],
  ["machinery-assets"],
  ["machinery-asset"],
  ["collectibles-valuables-assets"],
  ["collectibles-valuables-asset"],
  ["land-assets"],
  ["land-asset"],
  ["stocks-assets"],
  ["stocks-asset"],
  ["liability-assets"],
  ["liability-asset"],
  ["insurance-assets"],
  ["insurance-asset"],
  ["investment-assets"],
  ["investment-asset"],
  ["savings-assets"],
  ["savings-asset"],
  ["physical-cash-assets"],
  ["physical-cash-asset"],
  ["bank-account-assets"],
  ["bank-account-asset"],
  ["loans-assets"],
  ["loans-asset"],
  ["retirement-fund-assets"],
  ["retirement-fund-asset"],
] as const;

const ASSET_DASHBOARD_QUERY_KEYS = [
  ["total_asset_count"],
  ["total_physical_asset_count"],
  ["total_financial_asset_count"],
  ["top_asset_categories"],
  ["top_physical_asset_categories"],
  ["top_financial_asset_categories"],
  ["category_count"],
  ["physical_category_count"],
  ["financial_category_count"],
  ["total_largest_assets"],
  ["total_physical_largest_assets"],
  ["total_financial_largest_assets"],
  ["total_average_assets"],
  ["total_physical_average_assets"],
  ["total_financial_average_assets"],
  ["total_asset_worth"],
  ["total_physical_value"],
  ["total_financial_value"],
  ["networth"],
  ["networth-monthly-trend"],
] as const;

export const invalidateAssetQueries = async (queryClient: QueryClient, assetId?: string) => {
  const invalidations = ASSET_QUERY_KEYS.map((queryKey) => queryClient.invalidateQueries({ queryKey }));
  invalidations.push(...ASSET_DASHBOARD_QUERY_KEYS.map((queryKey) => queryClient.invalidateQueries({ queryKey })));
  if (assetId) invalidations.push(queryClient.invalidateQueries({ queryKey: ["asset", assetId] }));
  await Promise.all(invalidations);
};

export const invalidateAssetCategoryQueries = async (
  queryClient: QueryClient,
  listQueryKey: string,
  detailQueryKey: string,
) => {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: ["all_assets"] }),
    queryClient.invalidateQueries({ queryKey: [listQueryKey] }),
    queryClient.invalidateQueries({ queryKey: [detailQueryKey] }),
    ...ASSET_DASHBOARD_QUERY_KEYS.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  ]);
};

export const useGetAssets = (filters?: AssetFilters) => {
  return useQuery({
     queryKey: ["all_assets", filters],
    queryFn: async () => {
      try {
        const response = await api.get<AssetsResponse[]>(API_ENDPOINTS.ASSETS.BASE, {params: {...filters}});
        return response.data;
      } catch (error) {
        logApiError("Get Assets", error);
        throw error;
      }
    },
  });
};

export const useAsset = (id: string) => {
  return useQuery({
    queryKey: ["asset", id],
    queryFn: async () => {
      try {
        const response = await api.get<AssetsResponse>(`${API_ENDPOINTS.ASSETS.BASE}/${id}`)
        return response.data;
      } catch (error) {
        logApiError("Get Asset", error);
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useUpdateAsset = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateAssetsRequest }) => {
      try {
        const response = await api.patch<AssetsResponse>(`${API_ENDPOINTS.ASSETS.BASE}/${id}`, data);
        return response.data;
      } catch (error) {
        logApiError("Update Asset", error);
        throw error;
      }
    },

    onSuccess: async (_, variables) => invalidateAssetQueries(queryClient, variables.id),
  });
};

export const useDeleteAsset = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id }: { id: string; assetCategory?: string }) => {
      try {
        const response = await api.delete(`${API_ENDPOINTS.ASSETS.BASE}/${id}`);
        return response.data;
      } catch (error) {
        logApiError("Delete Asset: ", error);
        throw error;
      }
    },

    onSuccess: async (_, variables) => {
      const queryKeys = variables.assetCategory ? ASSET_CACHE_QUERY_KEYS[variables.assetCategory] : undefined;
      if (queryKeys) {
        await invalidateAssetCategoryQueries(queryClient, queryKeys.list, queryKeys.detail);
        queryClient.removeQueries({ queryKey: [queryKeys.detail] });
      } else {
        await invalidateAssetQueries(queryClient, variables.id);
      }
      queryClient.removeQueries({ queryKey: ["asset", variables.id], exact: true });
    },
  });
};


// count 
export const useGetTotalAssetCount = () => {
  return useQuery({
    queryKey: ["total_asset_count"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.TOTAL_COUNT)
        return response.data;
      } catch (error) {
        logApiError("Get total asset count", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useGetTotalPhysicalAssetCount = () => {
  return useQuery({
    queryKey: ["total_physical_asset_count"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.TOTAL_PHYSICAL_COUNT)
        return response.data;
      } catch (error) {
        logApiError("Get total physical asset count", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useGetTotalFinancialAssetCount = () => {
  return useQuery({
    queryKey: ["total_financial_asset_count"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.TOTAL_FINANCIAL_COUNT)
        return response.data;
      } catch (error) {
        logApiError("Get total financial asset count", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

// categories
export const useGetTopAssetCategories = () => {
  return useQuery({
    queryKey: ["top_asset_categories"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.TOP_CATEGORIES)
        return response.data;
      } catch (error) {
        logApiError("Get total asset count", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};


export const useGetPhysicalTopAssetCategories = () => {
  return useQuery({
    queryKey: ["top_physical_asset_categories"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.TOP_PHYSICAL_CATEGORIES)
        return response.data;
      } catch (error) {
        logApiError("Get top physical asset categories", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};


export const useGetFinancialTopAssetCategories = () => {
  return useQuery({
    queryKey: ["top_financial_asset_categories"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.TOP_FINANCIAL_CATEGORIES)
        return response.data;
      } catch (error) {
        logApiError("Get top financial asset categories", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

// categories count
export const useGetAssetCategoryCount = () => {
  return useQuery({
    queryKey: ["category_count"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.CATEGORIES_COUNT)
        return response.data;
      } catch (error) {
        logApiError("Get category count", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useGetPhysicalCategoryCount = () => {
  return useQuery({
    queryKey: ["physical_category_count"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.PHYSICAL_CATEGORIES_COUNT)
        return response.data;
      } catch (error) {
        logApiError("Get physical category count", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useGetFinancialCategoryCount = () => {
  return useQuery({
    queryKey: ["financial_category_count"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.FINANCIAL_CATEGORIES_COUNT)
        return response.data;
      } catch (error) {
        logApiError("Get financial category count", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};




// largest
export const useGetLargestAssets = () => {
  return useQuery({
    queryKey: ["total_largest_assets"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.LARGEST)
        return response.data;
      } catch (error) {
        logApiError("Get largest assets", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useGetPhysicalLargestAssets = () => {
  return useQuery({
    queryKey: ["total_physical_largest_assets"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.PHYSICAL_LARGEST)
        return response.data;
      } catch (error) {
        logApiError("Get physical largest assets", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useGetFinancialLargestAssets = () => {
  return useQuery({
    queryKey: ["total_financial_largest_assets"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.FINANCIAL_LARGEST)
        return response.data;
      } catch (error) {
        logApiError("Get financial largest assets", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};


// Average
export const useGetAssetsAverage = () => {
  return useQuery({
    queryKey: ["total_average_assets"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.AVERAGE)
        return response.data;
      } catch (error) {
        logApiError("Get average value of assets", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

export const useGetPhysicalAssetsAverage = () => {
  return useQuery({
    queryKey: ["total_physical_average_assets"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.AVERAGE_PHYSICAL)
        return response.data;
      } catch (error) {
        logApiError("Get average value of physical assets", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};


export const useGetFinancialAssetsAverage = () => {
  return useQuery({
    queryKey: ["total_financial_average_assets"],
    queryFn: async () => {
      try {
        const response = await api.get(API_ENDPOINTS.ASSETS.AVERAGE_FINANCIAL)
        return response.data;
      } catch (error) {
        logApiError("Get average value of financial assets", error);
        throw error;
      }
    },
    staleTime: 60 * 60 * 1000,
    gcTime: 60 * 60 * 1000, 
  });
};

