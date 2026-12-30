/**
 * Centralized API Client Abstraction
 * Ready to connect to the future Django REST Framework backend.
 * Currently, UI services resolve from typed mock datasets when
 * NEXT_PUBLIC_USE_MOCK_DATA !== "false".
 */

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1",
  useMockData: process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false",
  timeoutMs: 15000,
};

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
  source: "mock" | "api";
}

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const url = `${API_CONFIG.baseUrl}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status}): ${response.statusText}`);
  }

  const data = (await response.json()) as T;
  return { data, status: response.status, source: "api" };
}
