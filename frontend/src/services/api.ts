import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../stores/authStore';

const API_URL = import.meta.env.VITE_API_URL || '/api/v1';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const { tokens, user } = useAuthStore.getState();

        if (tokens?.accessToken) {
          config.headers.Authorization = `Bearer ${tokens.accessToken}`;
        }

        if (user?.tenantId) {
          config.headers['X-Tenant-Id'] = user.tenantId;
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response.data,
      async (error) => {
        if (error.response?.status === 401) {
          const { tokens } = useAuthStore.getState();

          // Try to refresh token
          if (tokens?.refreshToken) {
            try {
              const response = await this.client.post('/auth/refresh', {
                refreshToken: tokens.refreshToken,
              });

              const newTokens = response.data.tokens;
              useAuthStore.getState().login(useAuthStore.getState().user!, newTokens);

              // Retry original request
              error.config.headers.Authorization = `Bearer ${newTokens.accessToken}`;
              return this.client.request(error.config);
            } catch {
              useAuthStore.getState().logout();
              window.location.href = '/login';
            }
          } else {
            useAuthStore.getState().logout();
            window.location.href = '/login';
          }
        }

        return Promise.reject(error);
      }
    );
  }

  get<T = any>(url: string, config?: any): Promise<T> {
    return this.client.get(url, config);
  }

  post<T = any>(url: string, data?: any, config?: any): Promise<T> {
    return this.client.post(url, data, config);
  }

  patch<T = any>(url: string, data?: any, config?: any): Promise<T> {
    return this.client.patch(url, data, config);
  }

  put<T = any>(url: string, data?: any, config?: any): Promise<T> {
    return this.client.put(url, data, config);
  }

  delete<T = any>(url: string, config?: any): Promise<T> {
    return this.client.delete(url, config);
  }
}

export const api = new ApiService();

// API Endpoints
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (data: any) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.post('/auth/change-password', { currentPassword, newPassword }),
};

export const crmApi = {
  getContacts: (params?: any) => api.get('/crm/contacts', { params }),
  getContact: (id: string) => api.get(`/crm/contacts/${id}`),
  createContact: (data: any) => api.post('/crm/contacts', data),
  updateContact: (id: string, data: any) => api.patch(`/crm/contacts/${id}`, data),
  createActivity: (data: any) => api.post('/crm/activities', data),
  getTasks: (params?: any) => api.get('/crm/tasks', { params }),
  createTask: (data: any) => api.post('/crm/tasks', data),
  updateTask: (id: string, data: any) => api.patch(`/crm/tasks/${id}`, data),
};

export const dealsApi = {
  getDeals: (params?: any) => api.get('/deals', { params }),
  getDeal: (id: string) => api.get(`/deals/${id}`),
  createDeal: (data: any) => api.post('/deals', data),
  updateDeal: (id: string, data: any) => api.patch(`/deals/${id}`, data),
  getFinancials: (id: string) => api.get(`/deals/${id}/financials`),
};

export const propertiesApi = {
  searchProperties: (params?: any) => api.get('/properties/search', { params }),
  getProperties: (params?: any) => api.get('/properties', { params }),
  getProperty: (id: string) => api.get(`/properties/${id}`),
  createProperty: (data: any) => api.post('/properties', data),
  updateProperty: (id: string, data: any) => api.patch(`/properties/${id}`, data),
  deleteProperty: (id: string) => api.delete(`/properties/${id}`),
};

export const documentsApi = {
  getDocuments: (params?: any) => api.get('/documents', { params }),
  getDocument: (id: string) => api.get(`/documents/${id}`),
  createDocument: (data: any) => api.post('/documents', data),
  updateDocument: (id: string, data: any) => api.patch(`/documents/${id}`, data),
  requestSignature: (id: string, data: any) =>
    api.post(`/documents/${id}/request-signature`, data),
};

export const communicationApi = {
  getPosts: (params?: any) => api.get('/communication/posts', { params }),
  createPost: (data: any) => api.post('/communication/posts', data),
  createComment: (postId: string, data: any) =>
    api.post(`/communication/posts/${postId}/comments`, data),
  getChannels: () => api.get('/communication/channels'),
  createChannel: (data: any) => api.post('/communication/channels', data),
  getConversations: () => api.get('/communication/conversations'),
  getMessages: (conversationId: string) =>
    api.get(`/communication/conversations/${conversationId}/messages`),
  sendMessage: (data: any) => api.post('/communication/messages', data),
  getNotifications: () => api.get('/communication/notifications'),
  markNotificationRead: (id: string) =>
    api.patch(`/communication/notifications/${id}/read`),
};

export const aiApi = {
  chat: (data: any) => api.post('/ai/chat', data),
  getRecommendations: (params?: any) => api.get('/ai/recommendations/properties', { params }),
  optimizeListing: (propertyId: string) => api.post(`/ai/optimize/listing/${propertyId}`),
  getInsights: (params?: any) => api.get('/ai/insights', { params }),
  getDecisions: () => api.get('/ai/decisions'),
};

export const usersApi = {
  getUsers: (params?: any) => api.get('/users', { params }),
  getUser: (id: string) => api.get(`/users/${id}`),
  updateUser: (id: string, data: any) => api.patch(`/users/${id}`, data),
};

export const integrationsApi = {
  getIntegrations: () => api.get('/integrations'),
  getIntegration: (id: string) => api.get(`/integrations/${id}`),
  createIntegration: (data: any) => api.post('/integrations', data),
  updateIntegration: (id: string, data: any) => api.patch(`/integrations/${id}`, data),
  syncIntegration: (id: string) => api.post(`/integrations/${id}/sync`),
};
