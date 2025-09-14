import { Elysia, t } from "elysia";
import fs from "fs";

const app = new Elysia({
  name: "Upload API",
  detail: {
    description: "Upload API for the project",
  },
  serve: {
    maxRequestBodySize: 1024 * 1024 * 1024 * 10, // 10GB
  },
});
const hasher = new Bun.CryptoHasher("md5");

const uploadDir = Bun.env["CONTAINER_UPLOAD_DIR"] || "./uploads/";

if (!fs.existsSync(uploadDir)) {
  console.log(`Upload directory does not exist, creating it: ${uploadDir}`);
  fs.mkdirSync(uploadDir);
}

const secret = Bun.env["UPLOAD_SECRET"] || "secret";

app
  .get("/", () => {
    return {
      message: "Upload API is running",
      madeBy: "Kakas Group",
    };
  })
  .post(
    "/upload",
    async ({ body, status }) => {
      try {
        if (body.secret !== secret) {
          return status(401, {
            error: "Unauthorized",
          });
        }

        const attachment = body.file;
        const fileName = hasher
          .update(attachment)
          .digest("base64")
          .replaceAll("/", "")
          .replaceAll("+", "")
          .replaceAll("=", "");

        const filePath = `${uploadDir}${fileName}.${body.ext}`;
        const uploadURL = `/uploads/${fileName}.${body.ext}`;

        if (await Bun.file(filePath).exists()) {
          return {
            url: uploadURL,
            didExist: true,
            fileName,
          };
        }

        const x = await Bun.write(filePath, attachment);
        if (!x) {
          console.error(`Failed to write file to: ${filePath}`);
          return status(500, {
            error: "Failed to upload Attachment",
          });
        }

        return {
          url: uploadURL,
          didExist: false,
          fileName,
        };
      } catch (error) {
        console.error("Upload error:", error);
        return status(500, {
          error: "Internal server error during upload",
          details: error instanceof Error ? error.message : "Unknown error",
        });
      }
    },
    {
      body: t.Object({
        file: t.File(),
        ext: t.String(),
        secret: t.String(),
      }),

      response: {
        401: t.Object({
          error: t.String(),
        }),
        200: t.Object({
          url: t.String(),
          didExist: t.Boolean(),
          fileName: t.String(),
        }),
        500: t.Object({
          error: t.String(),
        }),
      },
    }
  );

app.listen(3000, () => {
  console.log("🚀 Upload server running on http://localhost:3000");
});
