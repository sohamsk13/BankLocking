import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"

export async function POST(req: Request) {
  const { mobile, pin, password } = await req.json()
  if (!mobile || !pin || !password) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 })
  const { users } = await getCollections()
  await users.updateOne(
    { mobile },
    { $set: { pin, password, require_credential_reset: false, updated_at: new Date() } },
  )
  return NextResponse.json({ ok: true })
}
