import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(3, "Enter at least 3 characters"),
  location: z.string().min(3, "Enter a location"),
  region: z.string().min(2, "Choose a region"),
  type: z.enum(["House", "Apartment", "Townhouse", "Land", "Commercial"]),
  listing: z.enum(["Sale", "Rent"]),
  price: z.coerce.number().int().positive("Price must be greater than zero"),
  beds: z.coerce.number().int().nonnegative(),
  baths: z.coerce.number().int().nonnegative(),
  area: z.coerce.number().int().positive("Area must be greater than zero"),
  gps: z.string(),
  verified: z.boolean(),
  featured: z.boolean(),
  imageUrl: z.string().url("Enter a valid image URL"),
  description: z.string().min(10, "Enter at least 10 characters"),
  featuresText: z.string(),
  status: z.enum(["Draft", "Published", "Archived"]),
});

export type PropertyFormInput = z.input<typeof propertySchema>;
export type PropertyFormValues = z.output<typeof propertySchema>;
