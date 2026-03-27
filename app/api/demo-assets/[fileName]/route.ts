import { promises as fs } from "node:fs";
import path from "node:path";

const allowedFileNames = new Set([
  "WechatIMG15572.jpg",
  "WechatIMG15573.jpg",
  "WechatIMG15574.jpg",
  "WechatIMG15575.jpg"
]);

function getContentType(fileName: string) {
  const extension = path.extname(fileName).toLowerCase();

  if (extension === ".png") {
    return "image/png";
  }

  if (extension === ".webp") {
    return "image/webp";
  }

  return "image/jpeg";
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ fileName: string }> }
) {
  const { fileName } = await context.params;
  const safeFileName = path.basename(fileName);

  if (!allowedFileNames.has(safeFileName)) {
    return new Response("Not found", { status: 404 });
  }

  const filePath = path.join(process.cwd(), "data", safeFileName);

  try {
    const fileBuffer = await fs.readFile(filePath);

    return new Response(fileBuffer, {
      headers: {
        "Content-Type": getContentType(safeFileName),
        "Cache-Control": "public, max-age=3600"
      }
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
