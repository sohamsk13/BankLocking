import { NextResponse } from "next/server"
import { faceHealth } from "@/lib/face-service"

export async function GET() {
  const status = await faceHealth()
  return NextResponse.json({ ok: !!status, status })
}
