import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"

export async function POST(req: Request) {
  const { mobile } = await req.json()
  if (!mobile) return NextResponse.json({ ok: false, error: "Missing mobile" }, { status: 400 })
  const { users } = await getCollections()
  const user = await users.findOne({ mobile })
  if (!user) return NextResponse.json({ ok: false, error: "User not found" }, { status: 404 })
  // keep status as PENDING_APPROVAL
  await users.updateOne({ mobile }, { $set: { status: "PENDING_APPROVAL", updated_at: new Date() } })
  return NextResponse.json({ ok: true })
}
