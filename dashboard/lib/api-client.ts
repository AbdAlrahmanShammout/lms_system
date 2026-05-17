import { LoginInput, LoginResponse } from '@/lib/auth-types';

const DEFAULT_API_URL = 'http://localhost:3000';
const NOT_FOUND_HTTP_STATUS = 404;
const UNAUTHORIZED_HTTP_STATUS = 401;
const LOGIN_PATH = '/auth/login';

type UnauthorizedHandler = () => void;

export class ApiClient {
  private readonly baseUrl: string;
  private accessToken: string | null = null;
  private unauthorizedHandler: UnauthorizedHandler | null = null;

  constructor(baseUrl: string = process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  setAccessToken(accessToken: string | null): void {
    this.accessToken = accessToken;
  }

  setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
    this.unauthorizedHandler = handler;
  }

  async login(input: LoginInput): Promise<LoginResponse> {
    return this.post<LoginResponse>('/auth/login', input);
  }

  async get<TResponse>(path: string): Promise<TResponse> {
    const response = await this.fetchWithHints(path, {
      method: 'GET',
      headers: this.createHeaders(),
    });

    return this.parseResponse<TResponse>(response, path);
  }

  async post<TResponse>(path: string, body: unknown): Promise<TResponse> {
    const response = await this.fetchWithHints(path, {
      method: 'POST',
      headers: this.createHeaders(),
      body: JSON.stringify(body),
    });

    return this.parseResponse<TResponse>(response, path);
  }

  async patch<TResponse>(path: string, body: unknown): Promise<TResponse> {
    const response = await this.fetchWithHints(path, {
      method: 'PATCH',
      headers: this.createHeaders(),
      body: JSON.stringify(body),
    });

    return this.parseResponse<TResponse>(response, path);
  }

  async delete<TResponse>(path: string): Promise<TResponse> {
    const response = await this.fetchWithHints(path, {
      method: 'DELETE',
      headers: this.createHeaders(),
    });

    return this.parseResponse<TResponse>(response, path);
  }

  async postForm<TResponse>(path: string, formData: FormData): Promise<TResponse> {
    const response = await this.fetchWithHints(path, {
      method: 'POST',
      headers: this.createAuthHeaders(),
      body: formData,
    });

    return this.parseResponse<TResponse>(response, path);
  }

  createFileUrl(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }

    return `${this.baseUrl}/${path.replace(/^\//, '')}`;
  }

  private async fetchWithHints(path: string, init: RequestInit): Promise<Response> {
    const url = `${this.baseUrl}${path}`;
    try {
      return await fetch(url, init);
    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error(
          `Cannot reach API at ${this.baseUrl}. Start the Nest backend (e.g. npm run backend:start:dev), set NEXT_PUBLIC_API_URL in dashboard/.env.local to match the API (see dashboard/.env.example), and use different ports for API vs Next.js if both run on your machine.`,
        );
      }
      throw error;
    }
  }

  private createHeaders(): HeadersInit {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    return {
      ...headers,
      ...this.createAuthHeaders(),
    };
  }

  private createAuthHeaders(): HeadersInit {
    const headers: Record<string, string> = {};

    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    return headers;
  }

  private resolveErrorMessage(response: Response, resourcePath: string, data: unknown): string {
    if (response.status === NOT_FOUND_HTTP_STATUS) {
      return (
        `Not found (${response.status}): ${this.baseUrl}${resourcePath}. ` +
        `The dashboard calls the Nest API URL from NEXT_PUBLIC_API_URL (${this.baseUrl}). ` +
        `If Next.js runs on another port (e.g. 3001), ensure NEXT_PUBLIC_API_URL points at ` +
        `the API base (often http://localhost:3000 from dashboard/.env.example), then restart the dashboard dev server.`
      );
    }
    return this.hasMessage(data) ? data.message : 'Request failed';
  }

  private async parseResponse<TResponse>(response: Response, resourcePath: string): Promise<TResponse> {
    const data = (await response.json().catch(() => null)) as TResponse | { message?: string } | null;

    if (!response.ok) {
      if (response.status === UNAUTHORIZED_HTTP_STATUS && resourcePath !== LOGIN_PATH) {
        this.unauthorizedHandler?.();
      }
      throw new Error(this.resolveErrorMessage(response, resourcePath, data));
    }

    return data as TResponse;
  }

  private hasMessage(data: unknown): data is { message: string } {
    return (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string'
    );
  }
}

export const apiClient = new ApiClient();
