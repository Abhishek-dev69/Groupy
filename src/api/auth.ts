import { ApiResponse, apiClient } from './client';
import { User, LoginCredentials, AuthResponse, SignupData } from '../models/auth';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // TODO: Replace with actual API call
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },

  async loginWithGoogle(): Promise<AuthResponse> {
    // TODO: Implement Google OAuth flow
    const response = await apiClient.post<AuthResponse>('/auth/google');
    return response.data;
  },

  async loginWithApple(): Promise<AuthResponse> {
    // TODO: Implement Apple OAuth flow
    const response = await apiClient.post<AuthResponse>('/auth/apple');
    return response.data;
  },

  async signup(data: SignupData): Promise<AuthResponse> {
    // TODO: Replace with actual API call
    const response = await apiClient.post<AuthResponse>('/auth/signup', data);
    return response.data;
  },

  async logout(): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.post('/auth/logout');
  },

  async getCurrentUser(): Promise<User> {
    // TODO: Replace with actual API call
    const response = await apiClient.get<ApiResponse<User>>('/auth/me');
    return response.data.data;
  },

  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    // TODO: Replace with actual API call
    const response = await apiClient.post<AuthResponse>('/auth/refresh', {
      refreshToken,
    });
    return response.data;
  },

  async resetPassword(email: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.post('/auth/reset-password', { email });
  },

  async updatePassword(oldPassword: string, newPassword: string): Promise<void> {
    // TODO: Replace with actual API call
    await apiClient.patch('/auth/password', {
      oldPassword,
      newPassword,
    });
  },
};