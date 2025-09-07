import { NextResponse } from "next/server"
import { getCollections } from "@/lib/db"

export async function POST(req: Request) {
  const { user_id, decision, reason, admin_token } = await req.json()
  if (!user_id || !decision) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 })

  // In real use, verify admin_token. Omitted here for brevity.
  const { users, audit_logs, payment_logs } = await getCollections()
  const now = new Date()

  if (decision === "approve") {
    await users.updateOne({ mobile: user_id }, { $set: { status: "ACTIVE", updated_at: now } })
    await payment_logs.insertOne({ user_id, status: "success", timestamp: now })
    await audit_logs.insertOne({ admin_id: "admin", action: `APPROVE ${user_id}`, timestamp: now })
    return NextResponse.json({ ok: true, status: "ACTIVE" })
  }

  if (decision === "reject") {
    await users.updateOne({ mobile: user_id }, { $set: { status: "REJECTED", updated_at: now } })
    await audit_logs.insertOne({
      admin_id: "admin",
      action: `REJECT ${user_id} reason=${reason || ""}`,
      timestamp: now,
    })
    // Simulate "send reason email" as a no-op
    return NextResponse.json({ ok: true, status: "REJECTED" })
  }

  return NextResponse.json({ ok: false, error: "Invalid decision" }, { status: 400 })
}
