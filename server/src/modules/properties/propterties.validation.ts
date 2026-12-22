
import { z } from "zod";

export const propertyFiltersSchema = z.object({
  q: z.string().optional(),
  type: z.enum([
    "House",
    "Apartment",
    "Townhouse",
    "Land",
    "Commercial",
  ]).optional(),
  listing: z.enum(["Sale", "Rent"]).optional(),
  region: z.string().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  beds: z.coerce.number().int().nonnegative().optional(),
  featured: z.enum(["true", "false"]).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(12),
});

export const createPropertySchema = z.object({
  title: z.string().min(3).max(255),
  location: z.string().min(3),
  region: z.string().min(2),
  type: z.enum([
    "House",
    "Apartment",
    "Townhouse",
    "Land",
    "Commercial",
  ]),
  listing: z.enum(["Sale", "Rent"]),
  price: z.number().int().positive(),
  beds: z.number().int().nonnegative().default(0),
  baths: z.number().int().nonnegative().default(0),
  area: z.number().int().positive(),
  gps: z.string().optional(),
  verified: z.boolean().default(false),
  featured: z.boolean().default(false),
  images: z.array(z.string().url()).default([]),
  videos: z.array(z.string().url()).default([]),
  description: z.string().min(10),
  features: z.array(z.string()).default([]),
  status: z.enum(["Draft", "Published", "Archived"]).default("Published"),
});

export const updatePropertySchema =
  createPropertySchema.partial();

export type PropertyFilters = z.infer<
  typeof propertyFiltersSchema
>;

export type CreatePropertyInput = z.infer<
  typeof createPropertySchema
>;

export type UpdatePropertyInput = z.infer<
  typeof updatePropertySchema
>;
