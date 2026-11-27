
import { z } from "zod";
import { REQUEST_STATUSES } from "../../types";

export const createRequestSchema = z.object({
  propertyId: z.string().uuid(),

  name: z.string().min(2).max(255),

  phone: z.string().min(7).max(30),

  type: z.enum([
    "Viewing",
    "Purchase",
    "Rent",
    "Info",
  ]),

  message: z.string().min(5).max(2000),
});

export const updateRequestStatusSchema = z.object({
  status: z.enum(REQUEST_STATUSES),
});

export const requestFiltersSchema = z.object({
  status: z.enum(REQUEST_STATUSES).optional(),

  type: z.enum([
    "Viewing",
    "Purchase",
    "Rent",
    "Info",
  ]).optional(),

  page: z.coerce.number().int().positive().default(1),

  limit: z.coerce.number().int().positive().max(50).default(12),
});

export type CreateRequestInput = z.infer<
  typeof createRequestSchema
>;

export type UpdateRequestStatusInput = z.infer<
  typeof updateRequestStatusSchema
>;

export type RequestFilters = z.infer<
  typeof requestFiltersSchema
>;
