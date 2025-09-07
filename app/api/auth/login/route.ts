import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"

export async function POST(req: Request) {
  const { mobile } = await req.json()
  if (!mobile) return NextResponse.json({ ok: false, error: "Missing mobile" }, { status: 400 })

  const { users } = await getCollections()
  const user = await users.findOne({ mobile })
  if (!user) return NextResponse.json({ ok: false, error: "User not found" }, { status: 404 })

  const requireReset = user.require_credential_reset !== false
  return NextResponse.json({ ok: true, user: { mobile, status: user.status }, requireReset })
}
