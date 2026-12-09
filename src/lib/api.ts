import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { config } from "@/src/config/config";
import { API_ENDPOINTS } from "@/src/constants/endpoints/apiEndpoints";

const api = axios.create({ baseURL: config.apiUrl, withCredentials: true });

type RetriableRequestConfig = InternalAxiosRequestConfig & { _retry?: boolean; _tokenGeneration?: number };

const refreshExcludedEndpoints = [API_ENDPOINTS.USERS.CREATE, API_ENDPOINTS.USERS.LOGIN, API_ENDPOINTS.USERS.LOGOUT, API_ENDPOINTS.USERS.REFRESH];
const sessionStartEndpoints = [API_ENDPOINTS.USERS.CREATE, API_ENDPOINTS.USERS.LOGIN];

const matchesEndpoint = (url: string | undefined, endpoint: string) => {
  const path = url?.split("?")[0];
  return Boolean(path && (path === endpoint || path.endsWith(endpoint)));
};

const shouldSkipRefresh = (url?: string) => refreshExcludedEndpoints.some(endpoint => matchesEndpoint(url, endpoint));

let refreshPromise: Promise<void> | null = null;
let tokenGeneration = 0;
let refreshFailedGeneration: number | null = null;
let sessionExpiredListener: (() => void) | null = null;
let sessionExpiredPending = false;

export const subscribeToSessionExpired = (listener: () => void) => {
  sessionExpiredListener = listener;
  if (sessionExpiredPending) {
    sessionExpiredPending = false;
    listener();
  }
  return () => {
    if (sessionExpiredListener === listener) sessionExpiredListener = null;
  };
};

const notifySessionExpired = () => {
  if (typeof window === "undefined") return;
  if (sessionExpiredListener) sessionExpiredListener();
  else sessionExpiredPending = true;
};

api.interceptors.request.use((request) => {
  (request as RetriableRequestConfig)._tokenGeneration = tokenGeneration;
  return request;
});

api.interceptors.response.use(response => {
  if (sessionStartEndpoints.some(endpoint => matchesEndpoint(response.config.url, endpoint))) {
    tokenGeneration += 1;
    refreshFailedGeneration = null;
    sessionExpiredPending = false;
  }
  return response;
}, async (error: AxiosError) => {
  const request = error.config as RetriableRequestConfig | undefined;
  if (error.response?.status === 401 && request?._retry && !shouldSkipRefresh(request.url)) {
    if (refreshFailedGeneration !== tokenGeneration) {
      refreshFailedGeneration = tokenGeneration;
      notifySessionExpired();
    }
    throw error;
  }

  if (error.response?.status !== 401 || !request || request._retry || shouldSkipRefresh(request.url)) {
    throw error;
  }

  if (request._tokenGeneration !== undefined && request._tokenGeneration < tokenGeneration) {
    request._retry = true;
    return api(request);
  }

  if (refreshFailedGeneration === tokenGeneration) {
    throw error;
  }

  request._retry = true;

  if (!refreshPromise) {
    refreshPromise = api.post(API_ENDPOINTS.USERS.REFRESH)
      .then(() => {
        tokenGeneration += 1;
        refreshFailedGeneration = null;
      })
      .catch(refreshError => {
        if (axios.isAxiosError(refreshError) && [401, 403].includes(refreshError.response?.status ?? 0)) {
          refreshFailedGeneration = tokenGeneration;
          notifySessionExpired();
        }
        throw refreshError;
      })
      .finally(() => { refreshPromise = null; });
  }

  await refreshPromise;
  return api(request);
});

export default api;