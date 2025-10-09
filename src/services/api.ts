import axios, { AxiosError, AxiosResponse } from "axios";

const BASE_URL = "http://10.0.2.2:3001";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    console.log(`[Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.warn("[Request Error]", error.message);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(`[Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error: AxiosError) => {
    const status = error.response?.status;
    const url = error.config?.url;
    const message = (error.response?.data as any)?.error || error.message;

    console.warn(`[Response Error] ${status} ${url}: ${message}`);
    return Promise.reject({
      status,
      message,
      url,
    });
  }
);

export default api;
