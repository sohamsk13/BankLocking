"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export default function LoginPage() {
  const [step, setStep] = useState<
    "mobile" | "otp" | "adminPin" | "changePin" | "face"
  >("mobile")
  const [mobile, setMobile] = useState("")
  const [otp, setOtp] = useState("")
  const [adminPin, setAdminPin] = useState("")
  const [newPin, setNewPin] = useState("")
  const [confirmPin, setConfirmPin] = useState("")
  const [loading, setLoading] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const router = useRouter()

  // Dummy values
  const DUMMY_OTP = "0000"
  const DUMMY_ADMIN_PIN = "1234"

  // Start webcam in Face Auth step
  useEffect(() => {
    if (step === "face") {
      async function startCamera() {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true })
          if (videoRef.current) videoRef.current.srcObject = stream
        } catch (err) {
          console.error("Camera access denied:", err)
        }
      }
      startCamera()
    }
  }, [step])

  // Send OTP (dummy)
  const sendOtp = () => {
    if (!mobile) {
      alert("Enter mobile number")
      return
    }
    setLoading(true)
    setTimeout(() => {
      alert(`Dummy OTP sent`)
      setStep("otp")
      setLoading(false)
    }, 1000)
  }

  // Verify OTP (dummy)
  const verifyOtp = () => {
    if (otp !== DUMMY_OTP) {
      alert("Invalid OTP, try again")
      return
    }
    setLoading(true)
    setTimeout(() => {
      setStep("adminPin")
      setLoading(false)
    }, 1000)
  }

  // Check Admin PIN (dummy)
  const checkAdminPin = () => {
    if (adminPin !== DUMMY_ADMIN_PIN) {
      alert("Wrong Admin PIN")
      return
    }
    setLoading(true)
    setTimeout(() => {
      setStep("changePin")
      setLoading(false)
    }, 1000)
  }

  // Change to new PIN
  const changePin = () => {
    if (newPin !== confirmPin) {
      alert("Pins do not match")
      return
    }
    if (!newPin) {
      alert("Enter a valid new PIN")
      return
    }
    setLoading(true)
    setTimeout(() => {
      alert("PIN successfully changed!")
      setStep("face")
      setLoading(false)
    }, 1000)
  }

  // Final Face Auth Submit (dummy success)
  const completeFaceAuth = () => {
    setLoading(true)
    setTimeout(() => {
      alert("Face Auth successful! Redirecting...")
      router.push("/locker")
    }, 1000)
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg border rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-indigo-700">
            {step === "mobile" && "Enter Mobile Number"}
            {step === "otp" && "Enter OTP"}
            {step === "adminPin" && "Enter Admin Provided PIN"}
            {step === "changePin" && "Set New PIN"}
            {step === "face" && "Face Authentication"}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {step === "mobile" && (
            <Input
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="rounded-lg"
            />
          )}

          {step === "otp" && (
            <Input
              placeholder="Enter OTP"
              type="password"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="rounded-lg"
            />
          )}

          {step === "adminPin" && (
            <Input
              placeholder="Enter Admin PIN"
              type="password"
              value={adminPin}
              onChange={(e) => setAdminPin(e.target.value)}
              className="rounded-lg"
            />
          )}

          {step === "changePin" && (
            <>
              <Input
                placeholder="New PIN"
                type="password"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                className="rounded-lg"
              />
              <Input
                placeholder="Confirm New PIN"
                type="password"
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value)}
                className="rounded-lg"
              />
            </>
          )}

          {step === "face" && (
            <div className="flex flex-col items-center space-y-4">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-[300px] h-[220px] object-cover rounded-lg border-4 border-indigo-600"
              />
              <p className="text-gray-500 text-sm">
                Position your face in the frame for authentication
              </p>
            </div>
          )}
        </CardContent>

        <CardFooter>
          {step === "mobile" && (
            <Button
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
              onClick={sendOtp}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Send OTP"}
            </Button>
          )}

          {step === "otp" && (
            <Button
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
              onClick={verifyOtp}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Verify OTP"}
            </Button>
          )}

          {step === "adminPin" && (
            <Button
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
              onClick={checkAdminPin}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Submit Admin PIN"}
            </Button>
          )}

          {step === "changePin" && (
            <Button
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
              onClick={changePin}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Save New PIN"}
            </Button>
          )}

          {step === "face" && (
            <Button
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
              onClick={completeFaceAuth}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Complete Login"}
            </Button>
          )}
        </CardFooter>
      </Card>
    </main>
  )
}
