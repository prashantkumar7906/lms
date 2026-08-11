// ── Centralized Frontend API Client ─────────────────────────────────

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = ''; // relative to origin for same-domain / Vite proxy / Worker
  }

  private getAuthToken(): string | null {
    try {
      const stored = localStorage.getItem('lms_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.role === 'admin') return 'nexora_session_admin_USR_ADM_01';
        return 'nexora_session_student_USR_STU_01';
      }
    } catch {
      // ignore
    }
    return null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...options,
      headers,
    };

    const url = `${this.baseUrl}${endpoint}`;

    try {
      const res = await fetch(url, config);
      const data: ApiResponse<T> = await res.json();

      if (!res.ok || !data.success) {
        const errorMsg = data.error?.message || `HTTP ${res.status}: ${res.statusText}`;
        const error = new Error(errorMsg);
        (error as any).code = data.error?.code || 'UNKNOWN_ERROR';
        (error as any).status = res.status;
        throw error;
      }

      return data.data as T;
    } catch (err: any) {
      console.warn(`[ApiClient] Request to ${endpoint} failed:`, err.message);
      throw err;
    }
  }

  public get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public post<T>(endpoint: string, body?: any, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public put<T>(endpoint: string, body?: any, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  public delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
