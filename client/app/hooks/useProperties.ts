"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addProperty, archiveProperty, getProperty, listAdminProperties, listProperties,
  type CreatePropertyInput,
} from "../lib/property-api";
import type { Filters } from "../lib/types";
import { toast } from "sonner";

export const useProperties = (filters: Filters = {}) =>
  useQuery({
    queryKey: ["properties", filters],
    queryFn: () => listProperties(filters),
    placeholderData: (previousData) => previousData,
  });

export const useAdminProperties = () => useQuery({
  queryKey: ["properties", "admin"],
  queryFn: listAdminProperties,
});

export const useProperty = (id: string) =>
  useQuery({
    queryKey: ["property", id],
    queryFn: () => getProperty(id),
    enabled: !!id,
  });

export const useCreateProperty = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (property: CreatePropertyInput) => addProperty(property),
    onSuccess: () => {
      toast.success("Property saved successfully");
      qc.invalidateQueries({ queryKey: ["properties"] });
    },
    onError: () => toast.error("Unable to publish property. Please try again."),
  });
};
export const useArchiveProperty = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: archiveProperty,
    onSuccess: () => {
      toast.success("Property archived");
      qc.invalidateQueries({ queryKey: ["properties"] });
    },
    onError: () => toast.error("Unable to archive property. Please try again."),
  });
};
