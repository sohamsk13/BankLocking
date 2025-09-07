"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCheck, Shield, Lock, Box, Home } from "lucide-react";

const features = [
  {
    href: "/onboard",
    icon: <UserCheck className="w-5 h-5" />,
    title: "User Onboarding",
  },
  {
    href: "/admin",
    icon: <Shield className="w-5 h-5" />,
    title: "Admin Portal",
  },
  {
    href: "/login",
    icon: <Lock className="w-5 h-5" />,
    title: "User Login",
  },
  {
    href: "/locker",
    icon: <Box className="w-5 h-5" />,
    title: "Locker Access",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-blue-900 shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-50 border-b border-blue-700">
      {/* Logo with Lock Symbol */}
      <div className="flex items-center gap-2 cursor-pointer transition-transform duration-300 hover:scale-105">
        <Lock className="w-6 h-6 text-white" />
        <h1 className="text-2xl font-extrabold text-white tracking-wide">
          NeuroLock
        </h1>
      </div>

      {/* Navigation Links */}
      <ul className="flex gap-8">
        {/* Home */}
        <li>
          <Link
            href="/"
            className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all duration-300 ${
              pathname === "/"
                ? "text-white font-semibold"
                : "text-gray-200 hover:text-blue-300"
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Link>
        </li>

        {/* Other Routes */}
        {features.map((f) => (
          <li key={f.href}>
            <Link
              href={f.href}
              className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all duration-300 ${
                pathname === f.href
                  ? "text-white font-semibold"
                  : "text-gray-200 hover:text-blue-300"
              }`}
            >
              {f.icon}
              <span>{f.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
