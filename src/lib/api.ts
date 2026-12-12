import type {
  User,
  Letter,
  Order,
  ProductionJob,
  Product,
  BlogPost,
  Tenant,
  Role,
  Paginated,
  ApiError,
  LoginInput,
  ChangePasswordInput,
} from 'cartas-shared';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api';

const TOKEN_KEY = 'cartas-admin-token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers ?? {}),
  };
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    clearToken();
    const error = new Error('Sessão expirada. Faça login novamente.') as Error & { code: string };
    error.code = 'UNAUTHORIZED';
    throw error;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const apiError = data as ApiError;
    const message = apiError.message ?? `Erro ${response.status}`;
    const error = new Error(message) as Error & { code?: string; status: number };
    error.code = apiError.code;
    error.status = response.status;
    throw error;
  }

  return data as T;
}

export const api = {
  login: (data: LoginInput) => request<{ token: string; user: User }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  getMe: () => request<User>('/auth/me'),

  changePassword: (data: ChangePasswordInput) =>
    request<{ ok: true }>('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getDashboard: () => request<DashboardStats>('/admin/dashboard'),

  listLetters: (params: { status?: string; writingMode?: string; deliveryMode?: string; kind?: string; page?: number } = {}) => {
    const search = new URLSearchParams();
    if (params.kind) search.set('kind', params.kind);
    if (params.status) search.set('status', params.status);
    if (params.writingMode) search.set('writingMode', params.writingMode);
    if (params.deliveryMode) search.set('deliveryMode', params.deliveryMode);
    if (params.page) search.set('page', String(params.page));
    return request<Paginated<Letter>>(`/admin/letters?${search.toString()}`);
  },

  getLetter: (id: string) => request<Letter>(`/admin/letters/${id}`),

  listOrders: (params: { status?: string; page?: number } = {}) => {
    const search = new URLSearchParams();
    if (params.status) search.set('status', params.status);
    if (params.page) search.set('page', String(params.page));
    return request<Paginated<Order>>(`/admin/orders?${search.toString()}`);
  },

  getOrder: (id: string) => request<Order>(`/admin/orders/${id}`),

  listProductionJobs: (status?: string) => {
    const search = status ? `?status=${status}` : '';
    return request<ProductionJob[]>(`/admin/production${search}`);
  },

  advanceProductionJob: (id: string) =>
    request<ProductionJob>(`/admin/production/${id}/advance`, { method: 'POST' }),

  retryProductionJob: (id: string) =>
    request<ProductionJob>(`/admin/production/${id}/retry`, { method: 'POST' }),

  listProducts: () => request<Product[]>('/admin/products'),

  createProduct: (data: unknown) =>
    request<Product>('/admin/products', { method: 'POST', body: JSON.stringify(data) }),

  updateProduct: (id: string, data: unknown) =>
    request<Product>(`/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  adjustStock: (id: string, stock: number) =>
    request<Product>(`/admin/products/${id}/stock`, {
      method: 'PATCH',
      body: JSON.stringify({ stock }),
    }),

  deleteProduct: (id: string) =>
    request<{ ok: true }>(`/admin/products/${id}`, { method: 'DELETE' }),

  listUsers: (params: { role?: Role; page?: number } = {}) => {
    const search = new URLSearchParams();
    if (params.role) search.set('role', params.role);
    if (params.page) search.set('page', String(params.page));
    return request<Paginated<User>>(`/admin/users?${search.toString()}`);
  },

  updateUserRole: (id: string, role: Role) =>
    request<User>(`/admin/users/${id}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role }),
    }),

  listBlogPosts: () => request<BlogPost[]>('/admin/blog'),

  createBlogPost: (data: unknown) =>
    request<BlogPost>('/admin/blog', { method: 'POST', body: JSON.stringify(data) }),

  updateBlogPost: (id: string, data: unknown) =>
    request<BlogPost>(`/admin/blog/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteBlogPost: (id: string) =>
    request<{ ok: true }>(`/admin/blog/${id}`, { method: 'DELETE' }),

  getSettings: () => request<AdminSettings>('/admin/settings'),

  updateSettings: (data: unknown) =>
    request<AdminSettings>('/admin/settings', { method: 'PUT', body: JSON.stringify(data) }),
};

export interface DashboardStats {
  lettersSent: number;
  revenueCents: number;
  productionQueue: number;
  pendingOrders: number;
  recentOrders: Order[];
  recentLetters: Letter[];
}

export interface AdminSettings {
  tenant: Tenant;
  letterPrices: Record<'manual' | 'digital' | 'printed', number>;
  invitationPrices: Record<'manual' | 'digital' | 'printed', number>;
  companyName: string;
  contactEmail: string;
}

export function formatBRL(cents: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);
}
