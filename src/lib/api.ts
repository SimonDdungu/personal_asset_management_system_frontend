import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { config } from "@/src/config/config";
import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";

const api = axios.create({ baseURL: config.apiUrl, withCredentials: true });

type RetriableRequestConfig = InternalAxiosRequestConfig & { _retry?: boolean; _tokenGeneration?: number };

const refreshExcludedEndpoints = [API_ENDPOINTS.USERS.CREATE, API_ENDPOINTS.USERS.LOGIN, API_ENDPOINTS.USERS.LOGOUT, API_ENDPOINTS.USERS.REFRESH];

const shouldSkipRefresh = (url?: string) => {
  const path = url?.split("?")[0];
  return refreshExcludedEndpoints.some(endpoint => path === endpoint || path?.endsWith(endpoint));
};

let refreshPromise: Promise<void> | null = null;
let tokenGeneration = 0;

api.interceptors.request.use((request) => {
  (request as RetriableRequestConfig)._tokenGeneration = tokenGeneration;
  return request;
});

api.interceptors.response.use(response => response, async (error: AxiosError) => {
  const request = error.config as RetriableRequestConfig | undefined;
  if (error.response?.status !== 401 || !request || request._retry || shouldSkipRefresh(request.url)) {
    throw error;
  }

  if (request._tokenGeneration !== undefined && request._tokenGeneration < tokenGeneration) {
    request._retry = true;
    return api(request);
  }
  request._retry = true;

  if (!refreshPromise) {
    refreshPromise = api.post(API_ENDPOINTS.USERS.REFRESH).then(() => { tokenGeneration += 1; }).finally(() => { refreshPromise = null; });
  }

  await refreshPromise;
  return api(request);
});

export default api;