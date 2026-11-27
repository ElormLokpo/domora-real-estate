
import type { Context } from "hono";

import * as requestService from "./requests.service";

import type {
  CreateRequestInput,
  RequestFilters,
  UpdateRequestStatusInput,
} from "./requests.validation";

// PUBLIC: Submit enquiry
export async function createRequest(c: Context) {
  try {
    const body = c.req.valid("json" as never) as CreateRequestInput;

    const request = await requestService.createRequest(body);

    if (!request) {
      return c.json({
        success: false,
        message: "Property not found or unavailable",
      }, 404);
    }

    return c.json({
      success: true,
      message: "Request submitted successfully",
      data: request,
    }, 201);
  } catch (error) {
    console.error("Create request error:", error);

    return c.json({
      success: false,
      message: "Failed to submit request",
    }, 500);
  }
}

// ADMIN: List enquiries
export async function getRequests(c: Context) {
  try {
    const filters = c.req.valid("query" as never) as RequestFilters;

    const result = await requestService.listRequests(filters);

    return c.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Get requests error:", error);

    return c.json({
      success: false,
      message: "Failed to retrieve requests",
    }, 500);
  }
}

// ADMIN: Get individual enquiry
export async function getRequest(c: Context) {
  try {
    const { id } = c.req.param();

    const request = await requestService.getRequestById(id);

    if (!request) {
      return c.json({
        success: false,
        message: "Request not found",
      }, 404);
    }

    return c.json({
      success: true,
      data: request,
    });
  } catch (error) {
    console.error("Get request error:", error);

    return c.json({
      success: false,
      message: "Failed to retrieve request",
    }, 500);
  }
}

// ADMIN: Update enquiry status
export async function updateRequestStatus(c: Context) {
  try {
    const { id } = c.req.param();

    const body = c.req.valid("json" as never) as UpdateRequestStatusInput;

    const request = await requestService.updateRequestStatus(
      id,
      body,
    );

    if (!request) {
      return c.json({
        success: false,
        message: "Request not found",
      }, 404);
    }

    return c.json({
      success: true,
      message: "Request status updated successfully",
      data: request,
    });
  } catch (error) {
    console.error("Update request status error:", error);

    return c.json({
      success: false,
      message: "Failed to update request",
    }, 500);
  }
}
