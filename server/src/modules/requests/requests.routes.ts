
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

import * as controller from "./requests.controller";
import { requireAdmin, type AppEnv } from "../auth/auth.middleware";

import {
  createRequestSchema,
  requestFiltersSchema,
  updateRequestStatusSchema,
} from "./requests.validation";

const requestsRouter = new Hono<AppEnv>();

const idSchema = z.object({
  id: z.string().uuid(),
});

// PUBLIC
requestsRouter.post(
  "/",
  zValidator("json", createRequestSchema),
  controller.createRequest,
);

// ADMIN
requestsRouter.get(
  "/",
  requireAdmin,
  zValidator("query", requestFiltersSchema),
  controller.getRequests,
);

requestsRouter.get(
  "/:id",
  requireAdmin,
  zValidator("param", idSchema),
  controller.getRequest,
);

requestsRouter.patch(
  "/:id/status",
  requireAdmin,
  zValidator("param", idSchema),
  zValidator("json", updateRequestStatusSchema),
  controller.updateRequestStatus,
);

export default requestsRouter;
