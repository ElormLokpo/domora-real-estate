import { api } from "../api";
import type { PropertyRequest, RequestStatus } from "./types";

type ApiResponse<T> = { success: boolean; data: T; message?: string };
type RequestListResponse = ApiResponse<PropertyRequest[]> & {
  pagination?: { page: number; limit: number; total: number; totalPages: number };
};
export type CreateRequestInput = Pick<PropertyRequest, "propertyId" | "name" | "phone" | "type" | "message">;

const requestPath = "/api/requests";

export async function listRequests(): Promise<PropertyRequest[]> {
  const response = await api.get<RequestListResponse>(requestPath, { params: { page: 1, limit: 50 } });
  return response.data.data;
}

export async function addRequest(request: CreateRequestInput): Promise<void> {
  await api.post<ApiResponse<unknown>>(requestPath, request);
}

export async function setRequestStatus(id: string, status: RequestStatus): Promise<void> {
  await api.patch<ApiResponse<unknown>>(`${requestPath}/${id}/status`, { status });
}
