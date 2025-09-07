import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Helper utilities for OTP and dates
export function genOtp(n = 6) {
  let s = ""
  for (let i = 0; i < n; i++) s += Math.floor(Math.random() * 10).toString()
  return s
}

export function addMinutes(date: Date, mins: number) {
  return new Date(date.getTime() + mins * 60000)
}
