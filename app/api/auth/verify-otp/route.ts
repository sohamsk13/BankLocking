import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"

export async function POST(req: Request) {
  const { mobile, otp } = await req.json()
  if (!mobile || !otp) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 })

  const { otp_logs, users } = await getCollections()
  const now = new Date()
  const log = await otp_logs.findOne({ mobile }, { sort: { created_at: -1 } })

  // Testing mode: always accept. Still check expiry to log correctness.
  const valid = !!log && log.otp === otp && new Date(log.expires_at) > now

  await users.updateOne({ mobile }, { $set: { mobile_verified: true, updated_at: now } })

  return NextResponse.json({
    ok: true,
    accepted: true,
    validMatched: !!log && log.otp === otp,
    notExpired: !!log && new Date(log.expires_at) > now,
  })
}
