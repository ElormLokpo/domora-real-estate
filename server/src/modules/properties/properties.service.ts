
import {
    and,
    eq,
    ilike,
    lte,
    gte,
    desc,
    sql,
} from "drizzle-orm";

import { getDb } from "../../db";
import { properties } from "../../db/schema";

import type {
    CreatePropertyInput,
    PropertyFilters,
    UpdatePropertyInput,
} from "./propterties.validation";

const db = await getDb();
// PUBLIC: List published properties with filters
export async function listProperties(filters: PropertyFilters) {
    const {
        q,
        type,
        listing,
        region,
        maxPrice,
        minPrice,
        beds,
        featured,
        page,
        limit,
    } = filters;

    const conditions = [
        eq(properties.status, "Published"),
    ];

    if (q) {
        conditions.push(
            // Search title and location
            sql`(
        ${properties.title} ILIKE ${`%${q}%`}
        OR ${properties.location} ILIKE ${`%${q}%`}
      )`,
        );
    }

    if (type) conditions.push(eq(properties.type, type));
    if (listing) conditions.push(eq(properties.listing, listing));
    if (region) conditions.push(eq(properties.region, region));
    if (maxPrice) conditions.push(lte(properties.price, maxPrice));
    if (minPrice) conditions.push(gte(properties.price, minPrice));

    if (beds !== undefined) {
        conditions.push(gte(properties.beds, beds));
    }

    if (featured !== undefined) {
        conditions.push(
            eq(properties.featured, featured === "true"),
        );
    }

    const where = and(...conditions);

    const offset = (page - 1) * limit;

    const [data, countResult] = await Promise.all([
        db
            .select()
            .from(properties)
            .where(where)
            .orderBy(desc(properties.featured), desc(properties.createdAt))
            .limit(limit)
            .offset(offset),

        db
            .select({ total: sql<number>`count(*)::int` })
            .from(properties)
            .where(where),
    ]);

    const total = countResult[0]?.total ?? 0;

    return {
        data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            hasNextPage: page * limit < total,
            hasPreviousPage: page > 1,
        },
    };
}

// PUBLIC: Get one published property
export async function getPropertyById(id: string) {
    const [property] = await db
        .select()
        .from(properties)
        .where(
            and(
                eq(properties.id, id),
                eq(properties.status, "Published"),
            ),
        )
        .limit(1);

    return property ?? null;
}

// ADMIN: List all properties, including drafts and archived
export async function listAdminProperties() {
    return db
        .select()
        .from(properties)
        .orderBy(desc(properties.createdAt));
}

// ADMIN: Create property
export async function createProperty(data: CreatePropertyInput) {
    const [property] = await db
        .insert(properties)
        .values(data)
        .returning();

    return property;
}

// ADMIN: Update property
export async function updateProperty(
    id: string,
    data: UpdatePropertyInput,
) {
    const [property] = await db
        .update(properties)
        .set({
            ...data,
            updatedAt: new Date(),
        })
        .where(eq(properties.id, id))
        .returning();

    return property ?? null;
}

// ADMIN: Archive property instead of deleting
export async function archiveProperty(id: string) {
    const [property] = await db
        .update(properties)
        .set({
            status: "Archived",
            updatedAt: new Date(),
        })
        .where(eq(properties.id, id))
        .returning();

    return property ?? null;
}
