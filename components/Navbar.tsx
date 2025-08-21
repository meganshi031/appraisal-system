// frontend/components/Navbar.tsx
"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-[#05203d] rounded p-2">
            <img
              src="/company-logo.png"
              alt="Company Logo"
              className="h-10 w-auto"
            />
          </div>
         
        </div>

        {/* Right: Navigation Links */}
        <nav className="flex gap-6 text-gray-700 font-medium">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/employ-details" className="hover:text-blue-600 transition">
            Employee
          </Link>
          <Link href="/manager" className="hover:text-blue-600 transition">
            Manager
          </Link>
        </nav>
      </div>
    </header>
  );
}
