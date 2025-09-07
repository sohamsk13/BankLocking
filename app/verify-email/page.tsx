"use client"

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: { token?: string }
}) {
  const token = searchParams?.token
  let status: "idle" | "ok" | "error" = "idle"
  let error = ""

  if (!token) {
    status = "error"
    error = "Missing token"
  } else {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/auth/verify-email?token=${encodeURIComponent(token)}`,
        { cache: "no-store" },
      )
      const data = await res.json()
      if (data.ok) status = "ok"
      else {
        status = "error"
        error = data.error || "Verification failed"
      }
    } catch (e: any) {
      status = "error"
      error = e?.message || "Unexpected error"
    }
  }

  return (
    <main className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Email Verification</h1>
      {status === "idle" && <p>Verifying...</p>}
      {status === "ok" && <p className="text-green-700">Email verified successfully. You can close this tab.</p>}
      {status === "error" && <p className="text-red-700">Error: {error || "Invalid or expired link."}</p>}
    </main>
  )
}
