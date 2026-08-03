"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm border-b">
      {/* Top Navbar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="text-2xl sm:text-3xl font-bold">
            <span className="text-teal-700">Soo</span>
            <span className="text-amber-500">da</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/" className="hover:text-teal-700">
              Home
            </Link>

            <Link href="/product-server" className="hover:text-teal-700">
              Product Server
            </Link>

            <Link href="/product" className="hover:text-teal-700">
              Product
            </Link>

            <Link href="/about-us" className="hover:text-teal-700">
              About
            </Link>

            <Link href="/contact-us" className="hover:text-teal-700">
              Contact
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-2 sm:gap-4">

            <button className="hidden sm:block text-xl">
              🔍
            </button>

            <button className="hidden sm:block text-xl">
              🤍
            </button>

            <button className="text-xl">
              🛒
            </button>

            <Link
              href="/login"
              className="bg-teal-700 text-white px-3 sm:px-5 py-2 rounded-lg text-sm sm:text-base"
            >
              Login
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-2xl ml-1"
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="lg:hidden border-t py-4">
            <div className="flex flex-col gap-4">

              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="hover:text-teal-700"
              >
                Home
              </Link>

              <Link
                href="/product-server"
                onClick={() => setMenuOpen(false)}
                className="hover:text-teal-700"
              >
                Product Server
              </Link>

              <Link
                href="/product"
                onClick={() => setMenuOpen(false)}
                className="hover:text-teal-700"
              >
                Product
              </Link>

              <Link
                href="/about-us"
                onClick={() => setMenuOpen(false)}
                className="hover:text-teal-700"
              >
                About
              </Link>

              <Link
                href="/contact-us"
                onClick={() => setMenuOpen(false)}
                className="hover:text-teal-700"
              >
                Contact
              </Link>

            </div>
          </nav>
        )}
      </div>
    </header>
  );
}