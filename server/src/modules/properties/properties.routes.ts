
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

import * as controller from "./properties.controllers";

import {
  propertyFiltersSchema,
  createPropertySchema,
  updatePropertySchema,
} from "./propterties.validation";

const propertiesRouter = new Hono();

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
  controller.getAdminProperties,
);

propertiesRouter.post(
  "/",
  zValidator("json", createPropertySchema),
  controller.createProperty,
);

propertiesRouter.patch(
  "/:id",
  zValidator("param", idSchema),
  zValidator("json", updatePropertySchema),
  controller.updateProperty,
);

propertiesRouter.patch(
  "/:id/archive",
  zValidator("param", idSchema),
  controller.archiveProperty,
);

export default propertiesRouter;
