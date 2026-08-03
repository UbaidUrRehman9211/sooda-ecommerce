import ProductCard from "../common/ProductCard";

export default function LatestProduct() {
  return (
    <section className="py-10 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-bold text-center mb-8">
          Latest Product
        </h2>

        <div className="flex gap-5">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>

      </div>
    </section>
  );
}