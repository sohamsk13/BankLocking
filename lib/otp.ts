export function genOtp(length = 6): string {
  let o = ""
  for (let i = 0; i < length; i++) o += Math.floor(Math.random() * 10).toString()
  return o
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60 * 1000)
}
