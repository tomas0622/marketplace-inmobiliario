/**
 * api.ts — Cliente HTTP base para comunicarse con el API de NestJS.
 *
 * Centraliza todas las llamadas al backend en un solo lugar.
 * Maneja automáticamente:
 * - URL base (distinta en desarrollo vs producción)
 * - Headers de autenticación (JWT)
 * - Errores de red y respuestas no-OK
 *
 * Uso:
 *   import { api } from '@/lib/api';
 *   const properties = await api.get('/properties');
 *   const result = await api.post('/auth/login', { email, password });
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface ApiOptions extends RequestInit {
  token?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
    const { token, headers: customHeaders, ...fetchOptions } = options;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    // Añadir token JWT si está disponible
    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseUrl}/api/v1${endpoint}`, {
      ...fetchOptions,
      headers,
    });

    // Manejar respuestas sin contenido (204 No Content)
    if (response.status === 204) {
      return undefined as T;
    }

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(data.message || 'Error en la solicitud', response.status, data);
    }

    return data as T;
  }

  async get<T>(endpoint: string, options?: ApiOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  async post<T>(endpoint: string, body?: unknown, options?: ApiOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async put<T>(endpoint: string, body?: unknown, options?: ApiOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async patch<T>(endpoint: string, body?: unknown, options?: ApiOptions): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async delete<T>(endpoint: string, options?: ApiOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

/**
 * ApiError — Error personalizado para respuestas no exitosas del API.
 * Incluye el status HTTP y los datos de la respuesta para debugging.
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** Instancia singleton del cliente API */
export const api = new ApiClient(API_BASE_URL);
