import { NextResponse } from "next/server"
import { signToken } from "@/lib/jwt"

export async function POST(req: Request) {
  const { username } = await req.json()
  // Accept any username for testing
  const token = await signToken({ admin_id: username || "admin" }, "2h")
  return NextResponse.json({ ok: true, token })
}
