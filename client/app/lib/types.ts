export type PropertyType =
  "House" | "Apartment" | "Townhouse" | "Land" | "Commercial";
export type Property = {
  id: string;
  title: string;
  location: string;
  region: string;
  type: PropertyType;
  listing: "Sale" | "Rent";
  price: number;
  beds: number;
  baths: number;
  area: number;
  gps: string | null;
  verified: boolean;
  featured: boolean;
  images: string[];
  videos?: string[];
  description: string;
  features: string[];
  status: "Draft" | "Published" | "Archived";
  createdAt?: string;
};
export type RequestType = "Viewing" | "Purchase" | "Rent" | "Info";
export type RequestStatus = "New" | "Contacted" | "Closed";
export type PropertyRequest = {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  phone: string;
  type: RequestType;
  message: string;
  status: RequestStatus;
  date: string;
};
export type Filters = {
  q?: string;
  type?: string;
  listing?: string;
  region?: string;
  maxPrice?: number;
  beds?: number;
};
