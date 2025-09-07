import { NextResponse } from "next/server"
import { faceVerify } from "@/lib/face-service"

export async function POST(req: Request) {
  const { user_id, image } = await req.json()

  if (!user_id || !image) {
    return NextResponse.json(
      { ok: false, error: "Missing user_id or image" },
      { status: 400 }
    )
  }

  const res = await faceVerify(user_id, image)
  return NextResponse.json({ ok: true, result: res })
}
