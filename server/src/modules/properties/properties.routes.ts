
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

import * as controller from "./properties.controllers";
import { requireAdmin, type AppEnv } from "../auth/auth.middleware";

import {
  propertyFiltersSchema,
  createPropertySchema,
  updatePropertySchema,
} from "./propterties.validation";

const propertiesRouter = new Hono<AppEnv>();

const idSchema = z.object({
  id: z.string().uuid(),
});

// PUBLIC ROUTES

propertiesRouter.get(
  "/",
  zValidator("query", propertyFiltersSchema),
  controller.getProperties,
);

propertiesRouter.get(
  "/:id",
  zValidator("param", idSchema),
  controller.getProperty,
);

// ADMIN ROUTES
// Attach requireAdmin middleware to these routes
// before exposing them in production.

propertiesRouter.get(
  "/admin/all",
  requireAdmin,
  controller.getAdminProperties,
);

propertiesRouter.post(
  "/",
  requireAdmin,
  zValidator("json", createPropertySchema),
  controller.createProperty,
);

propertiesRouter.patch(
  "/:id",
  requireAdmin,
  zValidator("param", idSchema),
  zValidator("json", updatePropertySchema),
  controller.updateProperty,
);

propertiesRouter.patch(
  "/:id/archive",
  requireAdmin,
  zValidator("param", idSchema),
  controller.archiveProperty,
);

export default propertiesRouter;
