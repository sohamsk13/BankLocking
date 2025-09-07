import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"
import { genOtp, addMinutes } from "@/lib/utils"

export async function POST(req: Request) {
  const { mobile } = await req.json()
  if (!mobile) return NextResponse.json({ ok: false, error: "Missing mobile" }, { status: 400 })
  const { otp_logs, users } = await getCollections()
  const otp = genOtp(6)
  const now = new Date()
  const expires_at = addMinutes(now, 5)

  await otp_logs.insertOne({ mobile, otp, expires_at, created_at: now })
  // Upsert a user shell if not exists
  await users.updateOne(
    { mobile },
    {
      $setOnInsert: {
        mobile,
        status: "PENDING_APPROVAL",
        mobile_verified: false,
        email_verified: false,
        face_registered: false,
        face_embedding: null,
        pin: null,
        password: null,
        require_credential_reset: true,
        created_at: now,
      },
      $set: { updated_at: now },
    },
    { upsert: true },
  )

  // For testing: return the OTP so UI can display (would not do in prod)
  return NextResponse.json({ ok: true, mobile, otp, expires_at })
}
