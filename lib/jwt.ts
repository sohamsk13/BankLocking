import { SignJWT, jwtVerify } from "jose"

const secret = process.env.JWT_SECRET
if (!secret) {
  throw new Error("JWT_SECRET is not set in environment variables")
}
const key = new TextEncoder().encode(secret)

export async function signToken(payload: Record<string, any>, expiresIn = "30m") {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(key)
}

export async function verifyToken(token: string) {
  const { payload } = await jwtVerify(token, key)
  return payload
}
