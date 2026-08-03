export default function About() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52?w=700"
              alt="About Store"
              className="w-full h-[400px] object-cover rounded-xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              About Our Store
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              Welcome to our online store, where quality meets affordability.
              We offer a wide range of premium products designed to make your
              shopping experience easy, enjoyable, and secure.
            </p>

            <p className="text-gray-600 leading-7 mb-6">
              Our mission is to provide customers with the latest trends,
              excellent customer service, and fast delivery. Every product is
              carefully selected to ensure the highest quality.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-lg shadow">
                <h3 className="text-2xl font-bold text-blue-600">10K+</h3>
                <p className="text-gray-600 mt-2">Happy Customers</p>
              </div>

              <div className="bg-white p-5 rounded-lg shadow">
                <h3 className="text-2xl font-bold text-blue-600">500+</h3>
                <p className="text-gray-600 mt-2">Premium Products</p>
              </div>

              <div className="bg-white p-5 rounded-lg shadow">
                <h3 className="text-2xl font-bold text-blue-600">24/7</h3>
                <p className="text-gray-600 mt-2">Customer Support</p>
              </div>

              <div className="bg-white p-5 rounded-lg shadow">
                <h3 className="text-2xl font-bold text-blue-600">100%</h3>
                <p className="text-gray-600 mt-2">Secure Shopping</p>
              </div>
            </div>

            <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}