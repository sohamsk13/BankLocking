import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"
import { verifyToken } from "@/lib/jwt"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const token = searchParams.get("token")
  if (!token) return NextResponse.json({ ok: false, error: "Missing token" }, { status: 400 })

  try {
    const payload = await verifyToken(token)
    const email = payload.email as string
    const mobile = payload.mobile as string
    const { email_tokens, users } = await getCollections()
    const rec = await email_tokens.findOne({ token })
    if (!rec) return NextResponse.json({ ok: false, error: "Invalid token" }, { status: 400 })
    if (new Date(rec.expires_at) < new Date())
      return NextResponse.json({ ok: false, error: "Token expired" }, { status: 400 })

    await users.updateOne({ mobile, email }, { $set: { email_verified: true, updated_at: new Date() } })
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Invalid token" }, { status: 400 })
  }
}
