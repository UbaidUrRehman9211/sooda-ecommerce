"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-3xl font-bold">
          <span className="text-teal-700">Soo</span>
          <span className="text-amber-500">da</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-teal-700 transition">
            Home
          </Link>

          <Link href="/product-server" className="hover:text-teal-700 transition">
            Product Server
          </Link>

          <Link href="/product" className="hover:text-teal-700 transition">
            product
          </Link>

          <Link href="/about-us" className="hover:text-teal-700 transition">
            About
          </Link>

          <Link href="/contact-us" className="hover:text-teal-700 transition">
            Contact
          </Link>

        </nav>

        <div className="flex items-center gap-4">
          <button className="text-xl">🔍</button>
          <button className="text-xl">🤍</button>
          <button className="text-xl">🛒</button>

          <Link
            href="/login"
            className="bg-teal-700 text-white px-5 py-2 rounded-lg hover:bg-teal-800 transition"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}