import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const file = searchParams.get("file");

    if (!file) {
      return NextResponse.json({ error: "Missing file parameter." }, { status: 400 });
    }

    // Sanitize filename to prevent directory traversal
    const safeFilename = path.basename(file);
    const filePath = path.join(process.cwd(), "storage", "resumes", safeFilename);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "File not found." }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);
    let mimeType = "application/octet-stream";
    if (safeFilename.endsWith(".pdf")) mimeType = "application/pdf";
    else if (safeFilename.endsWith(".docx")) mimeType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    else if (safeFilename.endsWith(".doc")) mimeType = "application/msword";

    return new Response(fileBuffer, {
      headers: {
        "Content-Type": mimeType,
        "Content-Disposition": `attachment; filename="${safeFilename}"`
      }
    });
  } catch (err: any) {
    console.error("Resume download error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
