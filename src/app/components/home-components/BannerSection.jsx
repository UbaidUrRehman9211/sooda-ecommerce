"user client"
import Link from "next/link";

export default function Banner() {
  return (
    <section className="bg-teal-50">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 items-center gap-10">
        <div>
          <span className="inline-block bg-amber-400 text-black px-4 py-2 rounded-full text-sm font-semibold">
            🔥 New Collection 2026
          </span>

          <h1 className="mt-6 text-5xl font-bold text-gray-900 leading-tight">
            Shop Smarter with <br />
            <span className="text-teal-700">Sooda</span>
          </h1>

          <p className="mt-5 text-gray-600 text-lg">
            Discover the latest fashion, electronics, beauty, and lifestyle
            products at unbeatable prices with fast delivery across Pakistan.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/shop"
              className="bg-teal-700 text-white px-6 py-3 rounded-lg hover:bg-teal-800 transition"
            >
              Shop Now
            </Link>

            <Link
              href="/categories"
              className="border border-teal-700 text-teal-700 px-6 py-3 rounded-lg hover:bg-teal-700 hover:text-white transition"
            >
              Explore
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
            alt="Banner"
            className="rounded-3xl shadow-xl w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}