import { relations, sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";


export const roleEnum = pgEnum("role", ["customer", "admin"]);

const createdAt = () => timestamp({ withTimezone: true }).notNull().defaultNow();

export const users = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  phone: text().notNull().unique(),
  passwordHash: text().notNull(),
  role: roleEnum().notNull().default("customer"),
  verifiedAt: timestamp({ withTimezone: true }),
  createdAt: createdAt(),
});


export const propertyTypeEnum = pgEnum("property_type", [
  "House",
  "Apartment",
  "Townhouse",
  "Land",
  "Commercial",
]);

export const listingTypeEnum = pgEnum("listing_type", [
  "Sale",
  "Rent",
]);

export const propertyStatusEnum = pgEnum("property_status", [
  "Draft",
  "Published",
  "Archived",
]);

export const properties = pgTable(
  "properties",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    title: varchar("title", { length: 255 }).notNull(),

    location: varchar("location", { length: 255 }).notNull(),

    region: varchar("region", { length: 100 }).notNull(),

    type: propertyTypeEnum("type").notNull(),

    listing: listingTypeEnum("listing").notNull(),

    price: integer("price").notNull(),

    beds: integer("beds").notNull().default(0),

    baths: integer("baths").notNull().default(0),

    area: integer("area").notNull(),

    gps: varchar("gps", { length: 100 }),

    verified: boolean("verified").notNull().default(false),

    featured: boolean("featured").notNull().default(false),

    images: text("images").array().notNull().default([]),
    videos: text("videos").array().notNull().default([]),

    description: text("description").notNull(),

    features: text("features").array().notNull().default([]),

    status: propertyStatusEnum("status")
      .notNull()
      .default("Published"),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("properties_region_idx").on(table.region),
    index("properties_type_idx").on(table.type),
    index("properties_listing_idx").on(table.listing),
    index("properties_status_idx").on(table.status),
    index("properties_price_idx").on(table.price),
    index("properties_featured_idx").on(table.featured),
  ],
);


export const requestTypeEnum = pgEnum("request_type", [
  "Viewing",
  "Purchase",
  "Rent",
  "Info",
]);

export const requestStatusEnum = pgEnum("request_status", [
  "New",
  "Contacted",
  "Closed",
]);

export const propertyRequests = pgTable(
  "property_requests",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    propertyId: uuid("property_id")
      .notNull()
      .references(() => properties.id, {
        onDelete: "restrict",
      }),

    name: varchar("name", { length: 255 }).notNull(),

    phone: varchar("phone", { length: 30 }).notNull(),

    type: requestTypeEnum("type").notNull(),

    message: text("message").notNull(),

    status: requestStatusEnum("status")
      .notNull()
      .default("New"),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("requests_property_id_idx").on(table.propertyId),
    index("requests_status_idx").on(table.status),
    index("requests_created_at_idx").on(table.createdAt),
  ],
);

export type PropertyRequest =
  typeof propertyRequests.$inferSelect;

export type NewPropertyRequest =
  typeof propertyRequests.$inferInsert;

export type Property = typeof properties.$inferSelect;
export type NewProperty = typeof properties.$inferInsert;


export type User = typeof users.$inferSelect
