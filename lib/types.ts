export type UserStatus = "PENDING_APPROVAL" | "ACTIVE" | "REJECTED"

export interface User {
  _id?: string
  mobile: string
  email?: string
  status: UserStatus
  mobile_verified: boolean
  email_verified: boolean
  face_registered: boolean
  face_embedding?: number[] | null
  pin?: string | null
  password?: string | null
  require_credential_reset?: boolean
  created_at: Date
  updated_at: Date
}

export interface OtpLog {
  _id?: string
  mobile: string
  otp: string
  expires_at: Date
  created_at: Date
}

export interface EmailToken {
  _id?: string
  email: string
  token: string
  expires_at: Date
  created_at: Date
}

export interface AuditLog {
  _id?: string
  admin_id: string
  action: string
  timestamp: Date
}

export interface PaymentLog {
  _id?: string
  user_id: string
  status: "success" | "failed"
  timestamp: Date
}

export interface AccessLog {
  _id?: string
  user_id: string
  status: "granted" | "denied"
  attempt_time: Date
  reason?: string
}
