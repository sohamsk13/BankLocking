"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Lock, 
  Unlock, 
  Shield, 
  User, 
  Key, 
  CheckCircle, 
  XCircle, 
  RotateCcw,
  Camera
} from "lucide-react"

async function post(path: string, body: any) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  return res.json()
}

export default function LockerPage() {
  const [userId, setUserId] = useState("")
  const [pin, setPin] = useState("")
  const [otp, setOtp] = useState("")
  const [serverOtp, setServerOtp] = useState<string | null>(null)
  const [verified, setVerified] = useState(false)
  const [granted, setGranted] = useState<boolean | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState(1) // 1: Face verification, 2: PIN+OTP, 3: Result
  const [lockerOpen, setLockerOpen] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Load sound effects
  useEffect(() => {
    audioRef.current = new Audio()
  }, [])

  // Handle video stream
  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream
    }
  }, [stream])

  // Cleanup stream
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [stream])

  const playSound = (sound: 'success' | 'error' | 'unlock' | 'lock') => {
    if (!audioRef.current) return
    
    const sounds = {
      success: 'https://assets.mixkit.co/sfx/preview/mixkit-game-ball-tap-2073.mp3',
      error: 'https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-notification-946.mp3',
      unlock: 'https://assets.mixkit.co/sfx/preview/mixkit-metallic-lock-mechanism-2342.mp3',
      lock: 'https://assets.mixkit.co/sfx/preview/mixkit-padlock-mechanism-2341.mp3'
    }
    
    audioRef.current.src = sounds[sound]
    audioRef.current.play().catch(() => {})
  }

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      })
      setStream(mediaStream)
    } catch (err) {
      console.error('Camera access denied')
    }
  }

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0)
        const dataUrl = canvas.toDataURL('image/jpeg')
        setCapturedImage(dataUrl)
        handleVerifyFace(dataUrl)
      }
    }
  }

 const [error, setError] = useState<string | null>(null)

const handleVerifyFace = async (dataUrl: string) => {
  if (!userId) {
    alert("Please enter your User ID first");
    return;
  }

  setIsProcessing(true);
  setError(null);

  try {
    const data = await post("/api/locker/request-access", { user_id: userId, image: dataUrl });

    if (data.ok && data.verified) {
      setVerified(true);
      setServerOtp(data.otp);
      setOtp(data.otp);
      setStep(2);
      playSound("success");
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    } else {
      setVerified(false);
      setError(data.error || "Face or User ID did not match");
      playSound("error");
    }
  } catch (err: any) {
    setVerified(false);
    setError("Server error. Please try again.");
    playSound("error");
  }

  setIsProcessing(false);
};


  const confirm = async () => {
    if (!pin || !otp) return
    
    setIsProcessing(true)
    const data = await post("/api/locker/confirm", { user_id: userId, pin, otp })
    
    if (data.ok) {
      setGranted(true)
      setStep(3)
      playSound('unlock')
      
      // Animate locker opening
      setTimeout(() => setLockerOpen(true), 1000)
    } else {
      setGranted(false)
      playSound('error')
    }
    setIsProcessing(false)
  }

  const resetProcess = () => {
    setVerified(false)
    setGranted(null)
    setPin("")
    setOtp("")
    setServerOtp(null)
    setStep(1)
    setLockerOpen(false)
    playSound('lock')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Secure Locker Access</h1>
          </div>
          <p className="text-gray-600">Two-factor authentication for maximum security</p>
        </motion.div>

        {/* Progress Indicators */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= num ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {num}
                </div>
                {num < 3 && (
                  <div className={`w-12 h-1 ${step > num ? 'bg-indigo-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Step 1: Face Verification */}
          <AnimatePresence mode="wait">
               {/* Step 1: Face Verification */}
{/* {step === 1 && (
  <motion.section key="step1" className="p-6">
    <div className="flex items-center gap-3 mb-4">
      <User className="w-6 h-6 text-indigo-600" />
      <h2 className="text-xl font-semibold">Face Verification</h2>
    </div>

    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Enter User ID
      </label>
      <input
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value.trim())}
      />
    </div>

    <div className="bg-gray-50 rounded-lg p-4 mb-4">
      <p className="text-sm text-gray-600 mb-3">
        Please position your face in the frame and ensure good lighting
      </p>
      <div className="relative">
        <div className="w-64 h-40 bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden relative mx-auto">
          {!stream && !capturedImage && (
            <div className="text-center">
              <Camera size={48} className="text-gray-400 mx-auto mb-2" />
              <button 
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
                onClick={startCamera}
                disabled={!userId} // ✅ Prevent starting camera without userId
              >
                Start Camera
              </button>
            </div>
          )}

                      {stream && !capturedImage && (
                        <>
                          <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className="w-full h-full object-cover rounded-lg"
                          />
                          <button 
                            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-gray-800 px-4 py-2 rounded-full font-medium"
                            onClick={captureImage}
                          >
                            Capture
                          </button>
                        </>
                      )}
                      {capturedImage && (
                        <img
                          src={capturedImage}
                          alt="Captured face"
                          className="w-full h-full object-cover rounded-lg"
                        />
                      )}
                    </div>
                    <canvas ref={canvasRef} className="hidden" />
                    {isProcessing && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    )}
                  </div>
                </div>

                {verified ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>Identity verified successfully</span>
                  </motion.div>
                ) : (
                  <p className="text-gray-500 text-sm">Awaiting facial verification...</p>
                )}
              </motion.section>
            )} */}

            {step === 1 && (
  <motion.section key="step1" className="p-6">
    <div className="flex items-center gap-3 mb-4">
      <User className="w-6 h-6 text-indigo-600" />
      <h2 className="text-xl font-semibold">Face Verification</h2>
    </div>

    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Enter User ID
      </label>
      <input
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value.trim())}
      />
    </div>

    <div className="bg-gray-50 rounded-lg p-4 mb-4">
      <p className="text-sm text-gray-600 mb-3">
        Please position your face in the frame and ensure good lighting
      </p>
      <div className="relative">
        <div className="w-64 h-40 bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden relative mx-auto">
          {/* Initial state: no stream, no image */}
          {!stream && !capturedImage && (
            <div className="text-center">
              <Camera size={48} className="text-gray-400 mx-auto mb-2" />
              <button
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
                onClick={startCamera}
                disabled={!userId} // prevent camera start without userId
              >
                Start Camera
              </button>
            </div>
          )}

          {/* When camera is running */}
          {stream && !capturedImage && (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover rounded-lg"
              />
              <button
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-gray-800 px-4 py-2 rounded-full font-medium"
                onClick={captureImage}
              >
                Capture
              </button>
            </>
          )}

          {/* After capture */}
          {capturedImage && (
            <div className="relative w-full h-full">
              <img
                src={capturedImage}
                alt="Captured face"
                className="w-full h-full object-cover rounded-lg"
              />
              <button
                className="absolute bottom-2 right-2 bg-white text-gray-800 px-3 py-1 rounded-lg text-xs"
                onClick={() => {
                  setCapturedImage(null)
                  setVerified(false)
                  setError(null)
                  startCamera()
                }}
              >
                Retry
              </button>
            </div>
          )}
        </div>

        <canvas ref={canvasRef} className="hidden" />

        {isProcessing && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>

    {/* Verification results */}
    {verified ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg"
      >
        <CheckCircle className="w-5 h-5" />
        <span>Identity verified successfully</span>
      </motion.div>
    ) : error ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg"
      >
        <XCircle className="w-5 h-5" />
        <span>{error}</span>
      </motion.div>
    ) : (
      <p className="text-gray-500 text-sm">Awaiting facial verification...</p>
    )}
  </motion.section>
)}


            {/* Step 2: PIN + OTP */}
            {step === 2 && (
              <motion.section
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Key className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-xl font-semibold">Security Verification</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      PIN Code
                    </label>
                    <input
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                      placeholder="Enter your PIN"
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      type="password"
                      maxLength={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Verification Code (OTP)
                    </label>
                    <input
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      type="text"
                      maxLength={6}
                    />
                    {serverOtp && (
                      <p className="text-xs text-gray-500 mt-1">
                        Demo OTP: {serverOtp}
                      </p>
                    )}
                  </div>

                  <button 
                    className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    onClick={confirm}
                    disabled={isProcessing || !pin || !otp}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Verifying...
                      </>
                    ) : (
                      <>
                        <Unlock className="w-4 h-4" />
                        Unlock Locker
                      </>
                    )}
                  </button>
                </div>

                <button 
                  onClick={() => setStep(1)}
                  className="text-indigo-600 text-sm mt-4 flex items-center gap-1"
                >
                  <RotateCcw className="w-4 h-4" />
                  Re-scan face
                </button>
              </motion.section>
            )}

            {/* Step 3: Result */}
            {step === 3 && (
              <motion.section
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-6 text-center"
              >
                <div className="mb-6">
                  <AnimatePresence>
                    {granted ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-green-600 mb-4"
                      >
                        <CheckCircle className="w-16 h-16 mx-auto" />
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-red-600 mb-4"
                      >
                        <XCircle className="w-16 h-16 mx-auto" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <h2 className="text-2xl font-bold mb-2">
                    {granted ? "Access Granted!" : "Access Denied"}
                  </h2>
                  <p className="text-gray-600">
                    {granted ? "Locker unlocked successfully" : "Invalid credentials or verification failed"}
                  </p>
                </div>

                {/* Locker Animation */}
                <div className="relative bg-gray-800 rounded-lg p-6 mb-6">
                  <div className="w-32 h-48 bg-gray-700 rounded-lg mx-auto relative overflow-hidden border-4 border-gray-600">
                    {/* Locker door */}
                    <motion.div
                      animate={{ rotateY: lockerOpen ? 120 : 0 }}
                      transition={{ duration: 1.5, type: "spring" }}
                      className="absolute inset-0 bg-gradient-to-b from-gray-600 to-gray-700 origin-left"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      {/* Locker handle */}
                      <div className="absolute right-4 top-1/2 w-2 h-8 bg-gray-400 rounded-full"></div>
                    </motion.div>
                    
                    {/* Locker interior (visible when open) */}
                    <AnimatePresence>
                      {lockerOpen && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1 }}
                          className="absolute inset-0 bg-yellow-100 flex items-center justify-center"
                        >
                          <div className="w-16 h-20 bg-brown-500 rounded"></div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {/* Status indicator */}
                  <div className={`absolute top-4 right-4 w-3 h-3 rounded-full ${granted ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>

                <button 
                  onClick={resetProcess}
                  className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Start Over
                </button>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {/* Security Badge */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500"
        >
          <Shield className="w-4 h-4" />
          <span>256-bit encryption • Secure facial recognition</span>
        </motion.div>
      </div>
    </div>
  )
}