"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Landmark, UserCheck, Shield, Lock, Box } from "lucide-react";

export default function HomePage() {
  const features = [
    {
      href: "/onboard",
      icon: <UserCheck className="w-7 h-7 text-blue-700" />,
      title: "User Onboarding",
      desc: "Complete registration and account setup with guided assistance.",
    },
    {
      href: "/admin",
      icon: <Shield className="w-7 h-7 text-blue-700" />,
      title: "Admin Portal",
      desc: "Comprehensive system management and user administration tools.",
    },
    {
      href: "/login",
      icon: <Lock className="w-7 h-7 text-blue-700" />,
      title: "User Login",
      desc: "Secure authentication with multi-factor protection.",
    },
    {
      href: "/locker",
      icon: <Box className="w-7 h-7 text-blue-700" />,
      title: "Locker Access",
      desc: "Instant facial recognition locker access and management.",
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between text-gray-900 px-6 py-12">
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Landmark className="w-10 h-10 text-blue-800" />
          <h1 className="text-5xl font-extrabold tracking-wide text-blue-900">
            NeuroLock
          </h1>
        </div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Your trusted platform for{" "}
          <span className="font-semibold text-blue-800">
            secure digital banking
          </span>{" "}
          and{" "}
          <span className="font-semibold text-blue-800">
            intelligent access control
          </span>
          .
        </p>
        <Link href="/onboard">
          <Button className="mt-8 px-10 py-4 text-lg rounded-xl bg-blue-800 hover:bg-blue-900 text-white shadow-md transition">
            Get Started
          </Button>
        </Link>
      </motion.div>

      {/* Features */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        {features.map((feature, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Link href={feature.href}>
              <Card className="rounded-xl bg-white border border-blue-100 shadow-sm hover:shadow-md transition cursor-pointer">
                <CardHeader className="flex items-center gap-3">
                  {feature.icon}
                  <CardTitle className="text-blue-900 text-xl font-semibold">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.desc}</p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>

     
    </div>
  );
}
