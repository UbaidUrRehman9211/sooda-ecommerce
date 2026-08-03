import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        
        <div>
          <h2 className="text-3xl font-bold">
            <span className="text-teal-500">Soo</span>
            <span className="text-amber-400">da</span>
          </h2>

          <p className="mt-4 text-gray-400">
            Shop smart with Sooda. Find quality products at the best prices
            with fast delivery across Pakistan.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>

            <li>
              <Link href="/shop" className="hover:text-white">
                Shop
              </Link>
            </li>

            <li>
              <Link href="/categories" className="hover:text-white">
                Categories
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>

          <p className="text-gray-400">📍 Islamabad, Pakistan</p>
          <p className="text-gray-400 mt-2">📞 +92 300 1234567</p>
          <p className="text-gray-400 mt-2">✉️ support@sooda.pk</p>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-gray-400">
        © 2026 <span className="text-white font-semibold">Sooda</span>. All Rights Reserved.
      </div>
    </footer>
  );
}