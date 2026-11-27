export const REQUEST_STATUSES = ["New", "Contacted", "Closed"] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];
