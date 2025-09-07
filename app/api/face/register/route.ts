import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"
import { faceRegister } from "@/lib/face-service"

export async function POST(req: Request) {
  try {
    const { user_id, image } = await req.json()

    if (!user_id || !image) {
      return NextResponse.json(
        { ok: false, error: "Missing user_id or image" },
        { status: 400 }
      )
    }

    // Call Python face register service
    const res = await faceRegister(user_id, image)
    if (!res.success) {
      return NextResponse.json(
        { ok: false, error: res.error || "Face register failed" },
        { status: 400 }
      )
    }

    const { users } = await getCollections()

    // Ensure user exists before updating
    const user = await users.findOne({ mobile: user_id })
    if (!user) {
      return NextResponse.json(
        { ok: false, error: "User not found" },
        { status: 404 }
      )
    }

    await users.updateOne({ mobile: user_id }, { $set: { face_registered: true, updated_at: new Date() } })


    return NextResponse.json({
      ok: true,
      message: res.message || "Face registered successfully",
    })
  } catch (err) {
    console.error("Face register error:", err)
    return NextResponse.json(
      { ok: false, error: "Internal server error" },
      { status: 500 }
    )
  }
}
