import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"
import { faceVerify } from "@/lib/face-service"
import { genOtp, addMinutes } from "@/lib/utils"

export async function POST(req: Request) {
  try {
    const { user_id, image } = await req.json()

    if (!user_id || !image) {
      return NextResponse.json(
        { ok: false, error: "Missing user_id or image" },
        { status: 400 }
      )
    }

    // Verify face only for this user_id
    const fv = await faceVerify(user_id, image)

    // Handle verification errors from face service
    if (!fv.success) {
      return NextResponse.json(
        { ok: false, error: fv.error || "Face verification service failed" },
        { status: 500 }
      )
    }

    if (!fv.verified) {
      return NextResponse.json(
        { ok: false, verified: false, error: "Face not verified" },
        { status: 401 }
      )
    }

    // Generate OTP
    const { otp_logs } = await getCollections()
    const otp = genOtp(6)
    const now = new Date()
    await otp_logs.insertOne({
      mobile: user_id,
      otp,
      expires_at: addMinutes(now, 5),
      created_at: now,
    })

    // Return OTP directly for testing
    return NextResponse.json({ ok: true, verified: true, user_id, otp })
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err.message || "Internal error" },
      { status: 500 }
    )
  }
}
