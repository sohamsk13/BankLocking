import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"
import { faceHealth } from "@/lib/face-service"

export async function GET() {
  const startedAt = Date.now()
  let dbOk = false
  let dbInfo: any = null

  try {
    const db = await getDb()
    // Ping the DB and read basic stats to ensure connectivity
    await db.command({ ping: 1 })
    const collections = await db.listCollections().toArray()
    dbOk = true
    dbInfo = {
      name: db.databaseName,
      collections: collections.map((c) => c.name),
    }
  } catch (e: any) {
    dbOk = false
    dbInfo = { error: e?.message || "DB error" }
  }

  const face = await faceHealth() // null if unreachable
  const ok = dbOk && !!face

  return NextResponse.json({
    ok,
    db: { ok: dbOk, info: dbInfo },
    faceService: {
      ok: !!face,
      info: face || { error: "FACE_SERVICE_URL unreachable" },
      baseUrl: process.env.FACE_SERVICE_URL || "http://localhost:5000",
    },
    elapsedMs: Date.now() - startedAt,
  })
}
