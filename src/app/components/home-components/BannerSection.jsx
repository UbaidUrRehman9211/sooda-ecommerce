import Link from "next/link";

export default function Banner() {
  return (
    <section className="bg-teal-50 w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-10">

        {/* Content */}
        <div className="w-full">
          <span className="inline-block bg-amber-400 text-black px-4 py-2 rounded-full text-xs sm:text-sm font-semibold">
            🔥 New Collection 2026
          </span>

          <h1 className="mt-5 sm:mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Shop Smarter
            <br />
            with <span className="text-teal-700">Sooda</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-gray-600 text-base sm:text-lg leading-7 max-w-xl">
            Discover the latest fashion, electronics, beauty, and lifestyle
            products at unbeatable prices with fast delivery across Pakistan.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/shop"
              className="bg-teal-700 text-white px-5 sm:px-6 py-3 rounded-lg hover:bg-teal-800 transition"
            >
              Shop Now
            </Link>

            <Link
              href="/categories"
              className="border border-teal-700 text-teal-700 px-5 sm:px-6 py-3 rounded-lg hover:bg-teal-700 hover:text-white transition"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="w-full flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
            alt="Banner"
            className="w-full max-w-sm sm:max-w-md rounded-3xl shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}