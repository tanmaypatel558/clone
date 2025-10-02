import { NextRequest, NextResponse } from "next/server"
import path from "path"
import { promises as fs } from "fs"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const category = String(formData.get("category") || "misc").trim()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Sanitize category and original filename
    const safeCategory = category.replace(/[^a-z0-9-_]/gi, "-").toLowerCase() || "misc"
    const originalName = (file.name || "upload").replace(/[^a-z0-9-_.]/gi, "-")
    const ext = path.extname(originalName) || ".jpg"
    const base = path.basename(originalName, ext)

    // Create a unique filename
    const timestamp = Date.now()
    const safeFilename = `${base}-${timestamp}${ext}`

    // Ensure target directory exists
    const publicDir = path.join(process.cwd(), "public", "images", safeCategory)
    await fs.mkdir(publicDir, { recursive: true })

    // Write file to disk
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const filePath = path.join(publicDir, safeFilename)
    await fs.writeFile(filePath, buffer)

    // Return the public path to use in the app
    const publicPath = `/images/${safeCategory}/${safeFilename}`
    return NextResponse.json({ ok: true, path: publicPath })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Upload failed" }, { status: 500 })
  }
}


