/**
 * Unified API Client for Backend Switching
 * Provides a consistent interface for communicating with FastAPI, Django, and Spring Boot backends
 */

// Backend configuration types
export type BackendType = 'fastapi' | 'django' | 'springboot';

export interface BackendConfig {
  type: BackendType;
  baseUrl: string;
  name: string;
  description: string;
}

export interface ApiClientConfig {
  backends: Record<BackendType, BackendConfig>;
  defaultBackend: BackendType;
  timeout: number;
  retryAttempts: number;
}

// API Response Types
export interface UnifiedResponse<T = any> {
  success: boolean;
  status: number;
  message: string;
  data?: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  };
  error?: {
    code: string;
    message: string;
    details?: Array<{
      code: string;
      message: string;
      field?: string;
    }>;
  };
  meta: {
    timestamp: string;
    version: string;
    backend: string;
  };
}

// Authentication Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  username?: string;
  role?: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: {
    id: string;
    email: string;
    username: string;
    first_name: string;
    last_name: string;
    role: string;
    is_verified: boolean;
    created_at: string;
    updated_at: string;
  };
}

// Error Types
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Default Backend Configurations
const DEFAULT_BACKENDS: Record<BackendType, BackendConfig> = {
  fastapi: {
    type: 'fastapi',
    baseUrl: process.env.NEXT_PUBLIC_FASTAPI_URL || 'http://localhost:8002',
    name: 'FastAPI Enhanced',
    description: 'High-performance Python API with async support'
  },
  django: {
    type: 'django',
    baseUrl: process.env.NEXT_PUBLIC_DJANGO_URL || 'http://localhost:8001',
    name: 'Django REST',
    description: 'Robust Python framework with comprehensive features'
  },
  springboot: {
    type: 'springboot',
    baseUrl: process.env.NEXT_PUBLIC_SPRINGBOOT_URL || 'http://localhost:8003',
    name: 'Spring Boot',
    description: 'Enterprise-grade Java framework'
  }
};

/**
 * Unified API Client Class
 */
export class UnifiedApiClient {
  private config: ApiClientConfig;
  private currentBackend: BackendType;
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor(config: Partial<ApiClientConfig> = {}) {
    this.config = {
      backends: DEFAULT_BACKENDS,
      defaultBackend: 'fastapi',
      timeout: 10000,
      retryAttempts: 3,
      ...config
    };

    // Use provided backends or merge with defaults
    if (config.backends) {
      this.config.backends = { ...DEFAULT_BACKENDS, ...config.backends };
    }

    this.currentBackend = this.config.defaultBackend;
  }

  /**
   * Get current backend configuration
   */
  getCurrentBackend(): BackendConfig {
    return this.config.backends[this.currentBackend];
  }

  /**
   * Switch to a different backend
   */
  switchBackend(backendType: BackendType): void {
    if (!this.config.backends[backendType]) {
      throw new Error(`Backend ${backendType} is not configured`);
    }
    this.currentBackend = backendType;
    // Clear tokens when switching backends
    this.accessToken = null;
    this.refreshToken = null;
  }

  /**
   * Get list of available backends
   */
  getAvailableBackends(): BackendConfig[] {
    return Object.values(this.config.backends);
  }

  /**
   * Set authentication tokens
   */
  setTokens(accessToken: string, refreshToken: string): void {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;

    // Store tokens in localStorage for persistence
    if (typeof window !== 'undefined') {
      localStorage.setItem('edtech_access_token', accessToken);
      localStorage.setItem('edtech_refresh_token', refreshToken);
      localStorage.setItem('edtech_current_backend', this.currentBackend);
    }
  }

  /**
   * Load tokens from localStorage
   */
  loadStoredTokens(): void {
    if (typeof window === 'undefined') return;

    this.accessToken = localStorage.getItem('edtech_access_token');
    this.refreshToken = localStorage.getItem('edtech_refresh_token');

    const storedBackend = localStorage.getItem('edtech_current_backend') as BackendType;
    if (storedBackend && this.config.backends[storedBackend]) {
      this.currentBackend = storedBackend;
    }
  }

  /**
   * Clear authentication tokens
   */
  clearTokens(): void {
    this.accessToken = null;
    this.refreshToken = null;

    if (typeof window !== 'undefined') {
      localStorage.removeItem('edtech_access_token');
      localStorage.removeItem('edtech_refresh_token');
      localStorage.removeItem('edtech_current_backend');
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.accessToken;
  }

  /**
   * Make HTTP request with unified error handling
   */
  private async makeRequest<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<UnifiedResponse<T>> {
    const backend = this.getCurrentBackend();
    const url = `${backend.baseUrl}${endpoint}`;

    const defaultHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    // Add authentication header if available
    if (this.accessToken) {
      defaultHeaders['Authorization'] = `Bearer ${this.accessToken}`;
    }

    // Add backend identification header
    defaultHeaders['X-Frontend-Backend'] = this.currentBackend;

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
      signal: AbortSignal.timeout(this.config.timeout),
    };

    let lastError: Error | null = null;

    // Retry logic
    for (let attempt = 0; attempt < this.config.retryAttempts; attempt++) {
      try {
        const response = await fetch(url, config);
        const data = await response.json();

        // Validate response format
        if (!this.isValidResponse(data)) {
          throw new ApiError(
            'Invalid response format from backend',
            response.status,
            'INVALID_RESPONSE'
          );
        }

        // Handle authentication errors
        if (response.status === 401 && this.refreshToken) {
          try {
            await this.refreshAccessToken();
            // Retry with new token
            config.headers = {
              ...config.headers,
              'Authorization': `Bearer ${this.accessToken}`,
            };
            continue; // Retry the request
          } catch (refreshError) {
            this.clearTokens();
            throw new ApiError(
              'Authentication failed',
              401,
              'AUTHENTICATION_FAILED'
            );
          }
        }

        return data as UnifiedResponse<T>;

      } catch (error) {
        lastError = error as Error;

        // Don't retry on authentication errors
        if (error instanceof ApiError && error.status === 401) {
          break;
        }

        // Wait before retry (exponential backoff)
        if (attempt < this.config.retryAttempts - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
        }
      }
    }

    throw lastError || new Error('Request failed');
  }

  /**
   * Validate response format
   */
  private isValidResponse(data: any): data is UnifiedResponse {
    return (
      typeof data === 'object' &&
      data !== null &&
      typeof data.success === 'boolean' &&
      typeof data.status === 'number' &&
      typeof data.message === 'string' &&
      typeof data.meta === 'object' &&
      data.meta !== null
    );
  }

  /**
   * Refresh access token
   */
  private async refreshAccessToken(): Promise<void> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    const backend = this.getCurrentBackend();
    const response = await fetch(`${backend.baseUrl}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `refreshToken=${encodeURIComponent(this.refreshToken)}`,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error('Token refresh failed');
    }

    this.setTokens(data.data.access_token, data.data.refresh_token);
  }

  /**
   * Authentication methods
   */
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const backend = this.getCurrentBackend();
    const params = new URLSearchParams({
      email: credentials.email,
      password: credentials.password,
    });

    const response = await fetch(`${backend.baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new ApiError(
        data.error?.message || 'Login failed',
        response.status,
        data.error?.code || 'LOGIN_FAILED'
      );
    }

    this.setTokens(data.data.access_token, data.data.refresh_token);
    return data.data;
  }

  async signup(userData: SignupRequest): Promise<AuthResponse> {
    const backend = this.getCurrentBackend();
    const params = new URLSearchParams({
      email: userData.email,
      password: userData.password,
      firstName: userData.firstName,
      lastName: userData.lastName,
      ...(userData.username && { username: userData.username }),
      ...(userData.role && { role: userData.role }),
    });

    const response = await fetch(`${backend.baseUrl}/api/v1/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new ApiError(
        data.error?.message || 'Signup failed',
        response.status,
        data.error?.code || 'SIGNUP_FAILED'
      );
    }

    this.setTokens(data.data.access_token, data.data.refresh_token);
    return data.data;
  }

  async logout(): Promise<void> {
    if (!this.accessToken) return;

    try {
      const backend = this.getCurrentBackend();
      await fetch(`${backend.baseUrl}/api/v1/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
        },
      });
    } catch (error) {
      // Ignore logout errors
    } finally {
      this.clearTokens();
    }
  }

  async getCurrentUser(): Promise<AuthResponse['user']> {
    if (!this.accessToken) {
      throw new ApiError('Not authenticated', 401, 'NOT_AUTHENTICATED');
    }

    const response = await this.makeRequest<AuthResponse['user']>('/api/v1/auth/me');
    return response.data!;
  }

  /**
   * Generic CRUD operations
   */
  async get<T = any>(endpoint: string): Promise<T> {
    const response = await this.makeRequest<T>(endpoint);
    if (!response.success) {
      throw new ApiError(response.message, response.status, response.error?.code || 'GET_FAILED');
    }
    return response.data!;
  }

  async post<T = any>(endpoint: string, data?: any): Promise<T> {
    const response = await this.makeRequest<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!response.success) {
      throw new ApiError(response.message, response.status, response.error?.code || 'POST_FAILED');
    }
    return response.data!;
  }

  async put<T = any>(endpoint: string, data: any): Promise<T> {
    const response = await this.makeRequest<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    if (!response.success) {
      throw new ApiError(response.message, response.status, response.error?.code || 'PUT_FAILED');
    }
    return response.data!;
  }

  async delete<T = any>(endpoint: string): Promise<T> {
    const response = await this.makeRequest<T>(endpoint, {
      method: 'DELETE',
    });
    if (!response.success) {
      throw new ApiError(response.message, response.status, response.error?.code || 'DELETE_FAILED');
    }
    return response.data!;
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<{ status: string; backend: string }> {
    const backend = this.getCurrentBackend();

    try {
      const response = await fetch(`${backend.baseUrl}/api/health`, {
        method: 'GET',
        signal: AbortSignal.timeout(5000), // Short timeout for health check
      });

      if (response.ok) {
        return {
          status: 'healthy',
          backend: backend.name
        };
      } else {
        return {
          status: 'unhealthy',
          backend: backend.name
        };
      }
    } catch (error) {
      return {
        status: 'error',
        backend: backend.name
      };
    }
  }
}

// Create default singleton instance
export const apiClient = new UnifiedApiClient();

// Export convenience hooks
export const useApiClient = () => apiClient;