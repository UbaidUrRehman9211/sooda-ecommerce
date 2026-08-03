import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white mt-12 sm:mt-16">
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">

        {/* About */}
        <div>
          <h2 className="text-3xl font-bold">
            <span className="text-teal-500">Soo</span>
            <span className="text-amber-400">da</span>
          </h2>

          <p className="mt-4 text-gray-400 leading-7 max-w-md">
            Shop smart with Sooda. Find quality products at the best prices
            with fast delivery across Pakistan.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>

            <li>
              <Link href="/shop" className="hover:text-white transition">
                Shop
              </Link>
            </li>

            <li>
              <Link
                href="/categories"
                className="hover:text-white transition"
              >
                Categories
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="hover:text-white transition"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Contact
          </h3>

          <div className="space-y-2 text-gray-400">
            <p>📍 Islamabad, Pakistan</p>
            <p>📞 +92 300 1234567</p>
            <p className="break-words">
              ✉️ support@sooda.pk
            </p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="w-full border-t border-gray-700 py-4 px-4 text-center text-gray-400 text-sm sm:text-base">
        © 2026{" "}
        <span className="text-white font-semibold">
          Sooda
        </span>
        . All Rights Reserved.
      </div>

    </footer>
  );
}