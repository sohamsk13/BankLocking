"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  CheckCircle,
  Mail,
  Smartphone,
  Camera,
  UploadCloud,
  ArrowRight,
  Landmark,
  Lock,
  Calendar,
} from "lucide-react";
import CameraCapture from "@/components/camera-capture";

// API helper
async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, { ...init });
  return res.json();
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [emailLink, setEmailLink] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [faceRegistered, setFaceRegistered] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // New dummy fields
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [lockerPlan, setLockerPlan] = useState("");
  const [tenure, setTenure] = useState("");

  // Request OTP
  const requestOtp = async () => {
    if (!mobile.match(/^\+?\d{10,15}$/)) {
      alert("Please enter a valid mobile number with country code.");
      return;
    }
    setLoading(true);
    try {
      const data = await api("/api/auth/request-otp", {
        method: "POST",
        body: JSON.stringify({ mobile }),
        headers: { "Content-Type": "application/json" },
      });
      if (data.ok) {
        setOtpSent(true);
        alert(`OTP sent successfully! Your OTP is: ${data.otp}`);
      } else {
        alert(data.error || "Failed to send OTP.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    if (otp.length < 4) {
      alert("Please enter a valid OTP.");
      return;
    }
    setLoading(true);
    try {
      const data = await api("/api/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({ mobile, otp }),
        headers: { "Content-Type": "application/json" },
      });
      if (data.ok) {
        setOtpVerified(true);
        setStep(2);
        alert("OTP verified successfully!");
      } else {
        alert(data.error || "OTP verification failed.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Request Email Link
  const requestEmailLink = async () => {
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      alert("Please enter a valid email.");
      return;
    }
    setLoading(true);
    try {
      const data = await api("/api/auth/request-email-link", {
        method: "POST",
        body: JSON.stringify({ email, mobile }),
        headers: { "Content-Type": "application/json" },
      });
      if (data.ok) {
        setEmailLink(data.link);
        alert("Email verification link sent successfully!");
      } else {
        alert(data.error || "Failed to send email link.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle face capture
  const handleCapture = async (dataUrl: string) => {
    setLoading(true);
    try {
      const data = await api("/api/face/register", {
        method: "POST",
        body: JSON.stringify({ user_id: mobile, image: dataUrl }),
        headers: { "Content-Type": "application/json" },
      });
      if (data.ok) {
        setFaceRegistered(true);
        setStep(4);
        alert("Face registered successfully!");
      } else {
        alert(data.error || "Face registration failed.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Final submission
  const submitFinal = async () => {
    if (loading || submitted) return;

    setLoading(true);
    try {
      const data = await api("/api/users/submit", {
        method: "POST",
        body: JSON.stringify({ mobile }),
        headers: { "Content-Type": "application/json" },
      });

      if (data.ok) {
        setSubmitted(true);
      } else {
        alert(data.error || "Submission failed.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: 1, title: "Mobile Verification", icon: <Smartphone className="w-5 h-5" /> },
    { id: 2, title: "Email Verification", icon: <Mail className="w-5 h-5" /> },
    { id: 3, title: "Face Registration", icon: <Camera className="w-5 h-5" /> },
    { id: 4, title: "Bank & Locker", icon: <Landmark className="w-5 h-5" /> },
    { id: 5, title: "Final Submission", icon: <UploadCloud className="w-5 h-5" /> },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-indigo-100 px-4 py-8 flex flex-col items-center">
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-indigo-800 mb-10 text-center leading-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Secure Onboarding
      </motion.h1>

      {/* Progress Bar */}
      <div className="flex justify-center gap-4 md:gap-10 mb-8 w-full max-w-4xl px-2">
        {steps.map(({ id, title, icon }) => {
          const isActive = step === id;
          const isCompleted = step > id;
          return (
            <div key={id} className="flex flex-col items-center flex-1 relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: id * 0.1 }}
                className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-md transition-all
                  ${
                    isCompleted
                      ? "bg-green-500 text-white"
                      : isActive
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
              >
                {isCompleted ? <CheckCircle className="w-6 h-6" /> : icon}
              </motion.div>
              <p
                className={`mt-2 text-xs md:text-sm font-medium ${
                  isActive ? "text-indigo-700" : "text-gray-500"
                } text-center`}
              >
                {title}
              </p>
              {id < steps.length && (
                <div
                  className={`absolute top-6 left-[55%] w-full h-0.5 ${
                    isCompleted ? "bg-green-500" : "bg-gray-300"
                  } hidden md:block`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="w-full max-w-lg">
        {step === 1 && (
          <StepCard title="Mobile Verification" icon={<Smartphone className="w-6 h-6" />}>
            <Input
              placeholder="+1234567890"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              type="tel"
              className="text-lg rounded-lg border-indigo-300 focus:ring-indigo-500"
              disabled={loading}
            />
            <Button
              className="w-full py-3 text-lg font-semibold"
              onClick={requestOtp}
              disabled={loading || !mobile.trim()}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </Button>
            {otpSent && (
              <>
                <Input
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  className="text-lg rounded-lg border-indigo-300 focus:ring-indigo-500"
                  disabled={loading}
                />
                <Button
                  className="w-full py-3 text-lg font-semibold bg-green-600 hover:bg-green-700"
                  onClick={verifyOtp}
                  disabled={loading || otp.length < 4}
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </Button>
              </>
            )}
          </StepCard>
        )}

        {step === 2 && (
          <StepCard title="Email Verification" icon={<Mail className="w-6 h-6" />}>
            <Input
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="text-lg rounded-lg border-indigo-300 focus:ring-indigo-500"
              disabled={loading}
            />
            <Button
              className="w-full py-3 text-lg font-semibold"
              onClick={requestEmailLink}
              disabled={loading || !email.trim()}
            >
              {loading ? "Sending Link..." : "Get Verification Link"}
            </Button>
            {emailLink && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center space-y-3 mt-4"
              >
                <a
                  className="text-indigo-600 underline font-medium hover:text-indigo-800"
                  href={emailLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Email Link
                </a>
                <Button
                  variant="outline"
                  className="py-2 px-6 text-indigo-700 border border-indigo-700"
                  onClick={() => {
                    setEmailVerified(true);
                    setStep(3);
                  }}
                >
                  I clicked the link
                </Button>
              </motion.div>
            )}
          </StepCard>
        )}

        {step === 3 && (
          <StepCard title="Face Registration" icon={<Camera className="w-6 h-6" />}>
            <p className="text-center text-gray-700 mb-2">
              Please capture a clear photo of your face.
            </p>
            <CameraCapture onCapture={handleCapture} />
            {loading && (
              <motion.div
                className="mt-4 text-indigo-600 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Processing image...
              </motion.div>
            )}
          </StepCard>
        )}

        {step === 4 && (
          <StepCard title="Bank & Locker Details" icon={<Landmark className="w-6 h-6" />}>
            <Input
              placeholder="Bank Account Number"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              type="text"
              className="text-lg rounded-lg border-indigo-300 focus:ring-indigo-500"
            />
            <Input
              placeholder="IFSC Code"
              value={ifsc}
              onChange={(e) => setIfsc(e.target.value)}
              type="text"
              className="text-lg rounded-lg border-indigo-300 focus:ring-indigo-500"
            />
            <div className="space-y-2">
              <label htmlFor="lockerPlan" className="font-medium text-gray-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-indigo-600" /> Select Locker Plan
              </label>
              <select
                id="lockerPlan"
                value={lockerPlan}
                onChange={(e) => setLockerPlan(e.target.value)}
                className="w-full p-3 rounded-lg border border-indigo-300 focus:ring-indigo-500"
              >
                <option value="">-- Choose a Plan --</option>
                <option value="basic">Basic Locker</option>
                <option value="premium">Premium Locker</option>
                <option value="vip">VIP Locker</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-medium text-gray-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" /> Minimum Tenure
              </label>
              <label htmlFor="tenureSelect" className="font-medium text-gray-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" /> Minimum Tenure
              </label>
              <select
                id="tenureSelect"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                className="w-full p-3 rounded-lg border border-indigo-300 focus:ring-indigo-500"
              >
                <option value="">-- Select Tenure --</option>
                <option value="1">1 Year</option>
                <option value="3">3 Years</option>
                <option value="5">5 Years</option>
              </select>
            </div>
            <Button
              className="w-full py-3 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 mt-4"
              onClick={() => setStep(5)}
              disabled={!accountNumber || !ifsc || !lockerPlan || !tenure}
            >
              Save & Continue
            </Button>
          </StepCard>
        )}

        {step === 5 && (
          <StepCard title="Final Submission" icon={<UploadCloud className="w-6 h-6" />}>
            <p className="text-center text-gray-700 mb-4">
              Review your details and submit for approval.
            </p>
            <Button
              className="w-full py-3 text-lg font-semibold flex items-center justify-center gap-3"
              onClick={submitFinal}
              disabled={submitted || loading}
            >
              {submitted ? (
                <>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  Submitted Successfully
                </>
              ) : loading ? (
                "Submitting..."
              ) : (
                <>
                  Submit for Approval <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
            <p className="mt-2 text-center text-gray-600">
              Next, Admin will approve your profile.
            </p>
          </StepCard>
        )}
      </div>
    </main>
  );
}

/* Step Card Component */
function StepCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className="shadow-xl rounded-xl border border-indigo-200 bg-white mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-indigo-700 text-xl font-semibold">
          {icon} {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">{children}</CardContent>
    </Card>
  );
}
