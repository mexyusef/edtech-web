import { useState, useEffect, useCallback } from 'react';
import { apiClient, UnifiedApiClient, BackendType, AuthResponse, LoginRequest, SignupRequest } from '@/lib/api/unified-client';

/**
 * Hook for API client management
 */
export function useApiClient() {
  const [client] = useState(() => apiClient);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<AuthResponse['user'] | null>(null);
  const [loading, setLoading] = useState(false);

  // Load stored tokens on mount
  useEffect(() => {
    client.loadStoredTokens();
    setIsAuthenticated(client.isAuthenticated());

    // Load current user if authenticated
    if (client.isAuthenticated()) {
      loadCurrentUser();
    }
  }, []);

  const loadCurrentUser = useCallback(async () => {
    try {
      const currentUser = await client.getCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Failed to load current user:', error);
      client.clearTokens();
      setIsAuthenticated(false);
      setUser(null);
    }
  }, [client]);

  const login = useCallback(async (credentials: LoginRequest) => {
    setLoading(true);
    try {
      const authResponse = await client.login(credentials);
      setUser(authResponse.user);
      setIsAuthenticated(true);
      return authResponse;
    } catch (error) {
      console.error('Login failed:', error);
      setIsAuthenticated(false);
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [client]);

  const signup = useCallback(async (userData: SignupRequest) => {
    setLoading(true);
    try {
      const authResponse = await client.signup(userData);
      setUser(authResponse.user);
      setIsAuthenticated(true);
      return authResponse;
    } catch (error) {
      console.error('Signup failed:', error);
      setIsAuthenticated(false);
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [client]);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await client.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      setLoading(false);
    }
  }, [client]);

  const switchBackend = useCallback((backendType: BackendType) => {
    client.switchBackend(backendType);
    setIsAuthenticated(client.isAuthenticated());

    // Clear user info when switching backends
    if (!client.isAuthenticated()) {
      setUser(null);
    }
  }, [client]);

  return {
    client,
    isAuthenticated,
    user,
    loading,
    login,
    signup,
    logout,
    switchBackend,
    loadCurrentUser,
    getCurrentBackend: () => client.getCurrentBackend(),
    getAvailableBackends: () => client.getAvailableBackends(),
    healthCheck: () => client.healthCheck(),
  };
}

/**
 * Hook for backend switching
 */
export function useBackendSwitcher() {
  const { client, getCurrentBackend, getAvailableBackends, switchBackend } = useApiClient();

  const [backends] = useState(() => getAvailableBackends());
  const [currentBackend, setCurrentBackend] = useState(() => getCurrentBackend());

  const handleSwitchBackend = useCallback((backendType: BackendType) => {
    switchBackend(backendType);
    setCurrentBackend(getCurrentBackend());
  }, [client, getCurrentBackend, switchBackend]);

  return {
    backends,
    currentBackend,
    switchBackend: handleSwitchBackend,
  };
}

/**
 * Hook for authentication state
 */
export function useAuth() {
  const { isAuthenticated, user, loading, login, signup, logout, client } = useApiClient();

  const refreshToken = useCallback(async () => {
    try {
      // Access private method through client
      const refreshToken = client['refreshToken'];
      if (refreshToken) {
        await client['refreshAccessToken']();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  }, [client]);

  const hasRole = useCallback((role: string) => {
    return user?.role === role;
  }, [user]);

  const isStudent = useCallback(() => hasRole('STUDENT'), [hasRole]);
  const isInstructor = useCallback(() => hasRole('INSTRUCTOR'), [hasRole]);
  const isAdmin = useCallback(() => hasRole('ADMIN'), [hasRole]);

  return {
    isAuthenticated,
    user,
    loading,
    login,
    signup,
    logout,
    refreshToken,
    hasRole,
    isStudent,
    isInstructor,
    isAdmin,
  };
}

/**
 * Hook for API requests with error handling
 */
export function useApiRequest() {
  const { client } = useApiClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeRequest = useCallback(async <T = any>(
    requestFn: () => Promise<T>
  ): Promise<T | null> => {
    setLoading(true);
    setError(null);

    try {
      const result = await requestFn();
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'An error occurred';
      setError(errorMessage);
      console.error('API Request Error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [client]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    loading,
    error,
    executeRequest,
    clearError,
  };
}

/**
 * Hook for paginated data
 */
export function usePaginatedData<T = any>(
  endpoint: string,
  initialPage: number = 1,
  initialLimit: number = 20
) {
  const { client } = useApiClient();
  const { executeRequest, loading, error } = useApiRequest();

  const [data, setData] = useState<T[]>([]);
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: initialLimit,
    total: 0,
    total_pages: 0,
    has_next: false,
    has_prev: false,
  });

  const fetchData = useCallback(async (page: number = pagination.page, limit: number = pagination.limit) => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    const result = await executeRequest(async () => {
      return client.get(`${endpoint}?${params}`);
    });

    if (result) {
      // Handle both paginated and non-paginated responses
      if (typeof result === 'object' && result !== null && 'data' in result) {
        setData(result.data);
        if ('pagination' in result) {
          setPagination(result.pagination);
        }
      } else {
        setData(Array.isArray(result) ? result : [result]);
      }
    }
  }, [client, executeRequest, endpoint, pagination.page, pagination.limit]);

  const nextPage = useCallback(() => {
    if (pagination.has_next) {
      fetchData(pagination.page + 1, pagination.limit);
    }
  }, [fetchData, pagination]);

  const prevPage = useCallback(() => {
    if (pagination.has_prev) {
      fetchData(pagination.page - 1, pagination.limit);
    }
  }, [fetchData, pagination]);

  const goToPage = useCallback((page: number) => {
    fetchData(page, pagination.limit);
  }, [fetchData, pagination.limit]);

  const refresh = useCallback(() => {
    fetchData(pagination.page, pagination.limit);
  }, [fetchData, pagination.page, pagination.limit]);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    pagination,
    loading,
    error,
    fetchData,
    nextPage,
    prevPage,
    goToPage,
    refresh,
  };
}

/**
 * Hook for real-time data (can be extended with WebSockets)
 */
export function useRealtimeData<T = any>(endpoint: string) {
  const { client } = useApiClient();
  const { executeRequest, loading, error } = useApiRequest();
  const [data, setData] = useState<T | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const fetchData = useCallback(async () => {
    const result = await executeRequest(async () => {
      return client.get(endpoint);
    });

    if (result) {
      setData(result);
      setIsConnected(true);
    } else {
      setIsConnected(false);
    }
  }, [client, executeRequest, endpoint]);

  // Polling mechanism (can be replaced with WebSockets)
  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 30000); // Poll every 30 seconds

    return () => {
      clearInterval(interval);
    };
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    isConnected,
    refresh: fetchData,
  };
}

/**
 * Hook for form submissions
 */
export function useFormSubmission<T = any>(endpoint: string, method: 'POST' | 'PUT' | 'DELETE' = 'POST') {
  const { client } = useApiClient();
  const { executeRequest, loading, error } = useApiRequest();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback(async (data: any) => {
    setIsSubmitting(true);

    const result = await executeRequest(async () => {
      switch (method) {
        case 'POST':
          return client.post(endpoint, data);
        case 'PUT':
          return client.put(endpoint, data);
        case 'DELETE':
          return client.delete(endpoint);
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
    });

    setIsSubmitting(false);
    return result;
  }, [client, executeRequest, endpoint, method]);

  return {
    submit,
    isSubmitting,
    loading,
    error,
  };
}