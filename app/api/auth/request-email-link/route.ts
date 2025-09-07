import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"
import { signToken } from "@/lib/jwt"
import { addMinutes } from "@/lib/utils"

export async function POST(req: Request) {
  const { email, mobile } = await req.json()
  if (!email || !mobile) return NextResponse.json({ ok: false, error: "Missing email or mobile" }, { status: 400 })

  const { email_tokens, users } = await getCollections()
  const token = await signToken({ email, mobile }, "30m")
  const now = new Date()
  const expires_at = addMinutes(now, 30)

  await email_tokens.insertOne({ email, token, expires_at, created_at: now })
  await users.updateOne({ mobile }, { $set: { email, updated_at: now } })

  const base = process.env.NEXT_PUBLIC_BASE_URL || ""
  const link = `${base}/verify-email?token=${encodeURIComponent(token)}`
  return NextResponse.json({ ok: true, link, token }) // token returned for testing
}
