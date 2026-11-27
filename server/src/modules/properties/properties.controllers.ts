
import type { Context } from "hono";

import * as propertyService from "./properties.service";

import type {
  PropertyFilters,
  CreatePropertyInput,
  UpdatePropertyInput,
} from "./propterties.validation";

export async function getProperties(c: Context) {
  try {
    const filters = c.req.valid("query" as never) as PropertyFilters;

    const result = await propertyService.listProperties(filters);

    return c.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Get properties error:", error);

    return c.json({
      success: false,
      message: "Failed to retrieve properties",
    }, 500);
  }
}

export async function getProperty(c: Context) {
  try {
    const { id } = c.req.param();

    const property = await propertyService.getPropertyById(id);

    if (!property) {
      return c.json({
        success: false,
        message: "Property not found",
      }, 404);
    }

    return c.json({
      success: true,
      data: property,
    });
  } catch (error) {
    console.error("Get property error:", error);

    return c.json({
      success: false,
      message: "Failed to retrieve property",
    }, 500);
  }
}

export async function getAdminProperties(c: Context) {
  try {
    const data = await propertyService.listAdminProperties();

    return c.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Admin properties error:", error);

    return c.json({
      success: false,
      message: "Failed to retrieve properties",
    }, 500);
  }
}

export async function createProperty(c: Context) {
  try {
    const body = c.req.valid("json" as never) as CreatePropertyInput;

    const property = await propertyService.createProperty(body);

    return c.json({
      success: true,
      message: "Property created successfully",
      data: property,
    }, 201);
  } catch (error) {
    console.error("Create property error:", error);

    return c.json({
      success: false,
      message: "Failed to create property",
    }, 500);
  }
}

export async function updateProperty(c: Context) {
  try {
    const { id } = c.req.param();

    const body = c.req.valid("json" as never) as UpdatePropertyInput;

    const property = await propertyService.updateProperty(id, body);

    if (!property) {
      return c.json({
        success: false,
        message: "Property not found",
      }, 404);
    }

    return c.json({
      success: true,
      message: "Property updated successfully",
      data: property,
    });
  } catch (error) {
    console.error("Update property error:", error);

    return c.json({
      success: false,
      message: "Failed to update property",
    }, 500);
  }
}

export async function archiveProperty(c: Context) {
  try {
    const { id } = c.req.param();

    const property = await propertyService.archiveProperty(id);

    if (!property) {
      return c.json({
        success: false,
        message: "Property not found",
      }, 404);
    }

    return c.json({
      success: true,
      message: "Property archived successfully",
      data: property,
    });
  } catch (error) {
    console.error("Archive property error:", error);

    return c.json({
      success: false,
      message: "Failed to archive property",
    }, 500);
  }
}
