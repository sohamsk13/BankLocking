const FACE_BASE = process.env.FACE_SERVICE_URL || "http://localhost:5000"

type FaceRegisterResp = { success: boolean; message?: string; error?: string }
type FaceVerifyResp = {
  success: boolean
  verified?: boolean
  user_id?: string
  confidence?: number
  distance?: number
  error?: string
}

export async function faceRegister(user_id: string, image: string): Promise<FaceRegisterResp> {
  const res = await fetch(`${FACE_BASE}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, image }),
  })
  return res.json()
}

export async function faceVerify(user_id: string, image: string): Promise<FaceVerifyResp> {
  const res = await fetch(`${FACE_BASE}/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, image }),  // send both
  })
  return res.json()
}


export async function faceHealth(): Promise<{ status: string; service: string } | null> {
  try {
    const res = await fetch(`${FACE_BASE}/health`)
    return await res.json()
  } catch {
    return null
  }
}
