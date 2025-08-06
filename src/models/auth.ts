export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  defaultBudget: {
    min: number;
    max: number;
  };
  defaultMoodTags: string[];
  defaultRadius: number;
  notifications: {
    polls: boolean;
    messages: boolean;
    recommendations: boolean;
  };
  theme: 'light' | 'dark' | 'auto';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}