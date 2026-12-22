import { Hono } from "hono";
import { env } from "../../config";
import { requireAdmin, type AppEnv } from "../auth/auth.middleware";

const mediaRouter = new Hono<AppEnv>();
const maxFileBytes = 100 * 1024 * 1024;

mediaRouter.post("/upload", requireAdmin, async (c) => {
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
    return c.json({ message: "Cloudinary is not configured on the server." }, 503);
  }

  const body = await c.req.parseBody();
  const file = body.file;
  if (!(file instanceof File) || (!file.type.startsWith("image/") && !file.type.startsWith("video/"))) {
    return c.json({ message: "Choose an image or video file." }, 400);
  }
  if (file.size === 0 || file.size > maxFileBytes) {
    return c.json({ message: "Files must be between 1 byte and 100 MB." }, 400);
  }

  const form = new FormData();
  form.append("file", file, file.name);
  form.append("folder", env.CLOUDINARY_FOLDER);
  const resourceType = file.type.startsWith("video/") ? "video" : "image";

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(env.CLOUDINARY_CLOUD_NAME)}/${resourceType}/upload`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`${env.CLOUDINARY_API_KEY}:${env.CLOUDINARY_API_SECRET}`).toString("base64")}`,
        },
        body: form,
      },
    );
    const result = await response.json() as {
      secure_url?: string;
      public_id?: string;
      resource_type?: string;
      error?: { message?: string };
    };
    if (!response.ok || !result.secure_url || !result.public_id) {
      return c.json({ message: result.error?.message ?? "Cloudinary upload failed." }, 502);
    }
    return c.json({ data: { url: result.secure_url, publicId: result.public_id, type: resourceType } });
  } catch {
    return c.json({ message: "Could not connect to Cloudinary. Please try again." }, 502);
  }
});

export default mediaRouter;
