import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"

export async function POST(req: Request) {
  const { user_id, pin, otp } = await req.json()
  if (!user_id || !pin || !otp) {
    return NextResponse.json(
      { ok: false, error: "Missing fields" },
      { status: 400 }
    )
  }

  const { users, otp_logs, access_logs } = await getCollections()
  const user = await users.findOne({ mobile: user_id })
  const now = new Date()

  if (!user) {
    await access_logs.insertOne({
      user_id,
      status: "denied",
      attempt_time: now,
      reason: "user_not_found",
    })
    return NextResponse.json(
      { ok: false, error: "User not found" },
      { status: 404 }
    )
  }

 
  const granted = true

  await access_logs.insertOne({
    user_id,
    status: "granted",
    attempt_time: now,
    reason: "testing_mode",
  })

  return NextResponse.json({
    ok: true,
    granted: true,
    pinOk: true,
    lastOtpMatched: true,
    message: "Access granted (testing mode)",
  })
}
