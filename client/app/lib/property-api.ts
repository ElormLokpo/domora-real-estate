import { api } from "../api";
import type { Filters, Property } from "./types";

type ApiResponse<T> = { success: boolean; data: T; message?: string };
type PropertyListResponse = ApiResponse<Property[]> & {
  pagination?: { page: number; limit: number; total: number; totalPages: number };
};
export type CreatePropertyInput = Omit<Property, "id">;

const propertyPath = "/api/properties";

export async function listProperties(filters: Filters = {}): Promise<Property[]> {
  const response = await api.get<PropertyListResponse>(propertyPath, {
    params: { ...filters, page: 1, limit: 50 },
  });
  return response.data.data;
}

export async function listAdminProperties(): Promise<Property[]> {
  const response = await api.get<ApiResponse<Property[]>>(`${propertyPath}/admin/all`);
  return response.data.data;
}

export async function getProperty(id: string): Promise<Property | null> {
  try {
    const response = await api.get<ApiResponse<Property>>(`${propertyPath}/${id}`);
    return response.data.data;
  } catch (error: unknown) {
    if (typeof error === "object" && error !== null && "response" in error &&
      (error as { response?: { status?: number } }).response?.status === 404) return null;
    throw error;
  }
}

export async function addProperty(property: CreatePropertyInput): Promise<Property> {
  const response = await api.post<ApiResponse<Property>>(propertyPath, property);
  return response.data.data;
}

export async function archiveProperty(id: string): Promise<Property> {
  const response = await api.patch<ApiResponse<Property>>(`${propertyPath}/${id}/archive`);
  return response.data.data;
}
