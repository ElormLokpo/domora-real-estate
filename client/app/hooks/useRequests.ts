"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addRequest, listRequests, setRequestStatus, type CreateRequestInput } from "../lib/request-api";
import type { RequestStatus } from "../lib/types";
import { toast } from "sonner";

export const useRequests = () =>
  useQuery({ queryKey: ["requests"], queryFn: listRequests });

export const useCreateRequest = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateRequestInput) => addRequest(request),
    onSuccess: () => {
      toast.success("Your enquiry was sent");
      qc.invalidateQueries({ queryKey: ["requests"] });
    },
    onError: () => toast.error("Unable to send your enquiry. Please try again."),
  });
};
export const useUpdateRequestStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: RequestStatus }) =>
      setRequestStatus(id, status),
    onSuccess: () => {
      toast.success("Request status updated");
      qc.invalidateQueries({ queryKey: ["requests"] });
    },
    onError: () => toast.error("Unable to update request status."),
  });
};
