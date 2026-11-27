
import {
    and,
    eq,
    desc,
    sql,
} from "drizzle-orm";

import { getDb } from "../../db";

import {
    properties,
    propertyRequests,
} from "../../db/schema";

import type {
    CreateRequestInput,
    RequestFilters,
    UpdateRequestStatusInput,
} from "./requests.validation";

const db = await getDb();

// PUBLIC: Create a property enquiry
export async function createRequest(data: CreateRequestInput) {
    // Ensure property exists and is publicly available
    const [property] = await db
        .select({
            id: properties.id,
        })
        .from(properties)
        .where(
            and(
                eq(properties.id, data.propertyId),
                eq(properties.status, "Published"),
            ),
        )
        .limit(1);

    if (!property) {
        return null;
    }

    const [request] = await db
        .insert(propertyRequests)
        .values(data)
        .returning();

    return request;
}

// ADMIN: Get all requests with property details
export async function listRequests(filters: RequestFilters) {
    const { status, type, page, limit } = filters;

    const conditions = [];

    if (status) {
        conditions.push(eq(propertyRequests.status, status));
    }

    if (type) {
        conditions.push(eq(propertyRequests.type, type));
    }

    const offset = (page - 1) * limit;

    const [data, countResult] = await Promise.all([
        db
            .select({
                id: propertyRequests.id,
                propertyId: propertyRequests.propertyId,
                propertyTitle: properties.title,
                name: propertyRequests.name,
                phone: propertyRequests.phone,
                type: propertyRequests.type,
                message: propertyRequests.message,
                status: propertyRequests.status,
                date: propertyRequests.createdAt,
            })
            .from(propertyRequests)
            .innerJoin(
                properties,
                eq(propertyRequests.propertyId, properties.id),
            )
            .where(conditions.length ? and(...conditions) : undefined)
            .orderBy(desc(propertyRequests.createdAt))
            .limit(limit)
            .offset(offset),

        db
            .select({
                total: sql<number>`count(*)::int`,
            })
            .from(propertyRequests)
            .where(conditions.length ? and(...conditions) : undefined),
    ]);

    const total = countResult[0]?.total ?? 0;

    return {
        data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
}

// ADMIN: Get one request
export async function getRequestById(id: string) {
    const [request] = await db
        .select({
            id: propertyRequests.id,
            propertyId: propertyRequests.propertyId,
            propertyTitle: properties.title,
            name: propertyRequests.name,
            phone: propertyRequests.phone,
            type: propertyRequests.type,
            message: propertyRequests.message,
            status: propertyRequests.status,
            date: propertyRequests.createdAt,
        })
        .from(propertyRequests)
        .innerJoin(
            properties,
            eq(propertyRequests.propertyId, properties.id),
        )
        .where(eq(propertyRequests.id, id))
        .limit(1);

    return request ?? null;
}

// ADMIN: Update request status
export async function updateRequestStatus(
    id: string,
    data: UpdateRequestStatusInput,
) {
    const [request] = await db
        .update(propertyRequests)
        .set({
            status: data.status,
            updatedAt: new Date(),
        })
        .where(eq(propertyRequests.id, id))
        .returning();

    return request ?? null;
}
