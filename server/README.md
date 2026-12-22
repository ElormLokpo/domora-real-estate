To install dependencies:
```sh
bun install
```

To run:
```sh
bun run dev
```

open http://localhost:3000

## Cloudinary media uploads

Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in
`server/.env` using the product environment details in the Cloudinary console.
`CLOUDINARY_FOLDER` defaults to `domora-homes`. Restart the server after editing
the environment. The client needs no Cloudinary credentials.

The admin dashboard’s Media tab uploads images and videos up to 100 MB each.

Listing videos require the `videos` column. Apply `drizzle/0001_property_videos.sql` to the database before deploying, or use the project's Drizzle push workflow after reviewing the schema changes.
