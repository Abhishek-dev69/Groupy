import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: any;
}

class ApiClient {
  private client: AxiosInstance;
  private tokenStorage = 'auth_token';
  private isRefreshing = false;
  private failedQueue: Array<{ resolve: (token: string) => void; reject: (error: any) => void }> = [];

  constructor(baseURL: string = process.env.REACT_APP_API_URL || 'http://localhost:3001/api') {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem(this.tokenStorage);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle errors and token refresh
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
          const refreshToken = localStorage.getItem('refresh_token');
          
          if (!refreshToken) {
            this.handleAuthFailure();
            return Promise.reject(this.createApiError(error));
          }

          if (this.isRefreshing) {
            // If already refreshing, queue this request
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            }).then((token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return this.client(originalRequest);
            }).catch((err) => {
              return Promise.reject(err);
            });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            // Attempt to refresh token
            const response = await this.client.post('/auth/refresh', {
              refreshToken,
            });

            const { token } = response.data;
            localStorage.setItem(this.tokenStorage, token);
            
            // Process queued requests
            this.processQueue(null, token);
            
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            // Refresh failed, clear tokens and process queue with error
            this.processQueue(refreshError, null);
            this.handleAuthFailure();
            return Promise.reject(this.createApiError(error));
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(this.createApiError(error));
      }
    );
  }

  private processQueue(error: any, token: string | null): void {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else if (token) {
        resolve(token);
      }
    });
    
    this.failedQueue = [];
  }

  private handleAuthFailure(): void {
    localStorage.removeItem(this.tokenStorage);
    localStorage.removeItem('refresh_token');
    
    // Emit a custom event instead of directly manipulating window.location
    // This allows the app to handle the logout gracefully
    window.dispatchEvent(new CustomEvent('auth:logout'));
  }

  private createApiError(error: AxiosError): ApiError {
    return {
      message: error.response?.data?.message || error.message || 'An error occurred',
      status: error.response?.status || 500,
      code: error.response?.data?.code,
      details: error.response?.data?.details,
    };
  }

  // HTTP methods
  public get<T = any>(url: string, config = {}): Promise<AxiosResponse<T>> {
    return this.client.get(url, config);
  }

  public post<T = any>(url: string, data?: any, config = {}): Promise<AxiosResponse<T>> {
    return this.client.post(url, data, config);
  }

  public put<T = any>(url: string, data?: any, config = {}): Promise<AxiosResponse<T>> {
    return this.client.put(url, data, config);
  }

  public patch<T = any>(url: string, data?: any, config = {}): Promise<AxiosResponse<T>> {
    return this.client.patch(url, data, config);
  }

  public delete<T = any>(url: string, config = {}): Promise<AxiosResponse<T>> {
    return this.client.delete(url, config);
  }

  public setAuthToken(token: string): void {
    localStorage.setItem(this.tokenStorage, token);
  }

  public clearAuthToken(): void {
    localStorage.removeItem(this.tokenStorage);
    localStorage.removeItem('refresh_token');
  }
}

export const apiClient = new ApiClient();