"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-10 mt-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Company */}
        <div>
          <h2 className="text-lg font-semibold mb-3">LockerApp Bank</h2>
          <p className="text-sm text-blue-100">
            Secure banking services with locker access and digital solutions.
          </p>
        </div>

        {/* Column 2: Services */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Services</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/onboard" className="hover:underline">
                User Onboarding
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:underline">
                Online Banking
              </Link>
            </li>
            <li>
              <Link href="/locker" className="hover:underline">
                Locker Access
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:underline">
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Support */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Support</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/help" className="hover:underline">
                Help Center
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:underline">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-700 mt-8 pt-4 text-center text-sm text-blue-200">
        © {new Date().getFullYear()} LockerApp Bank. All rights reserved.
      </div>
    </footer>
  );
}
