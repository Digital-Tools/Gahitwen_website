import { Link } from "react-router-dom";
import { productSummaries } from "../../lib/products";

const ProductsOverview = () => (
  <section className="border-t border-brown-900/10 px-4 pt-16 sm:px-6 lg:px-8">
    <div className="container mx-auto max-w-6xl">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl text-brown-950">Products we have built</h2>
        <Link to="/products" className="text-sm font-medium text-brown-950 underline underline-offset-4">
          View all products
        </Link>
      </div>
      <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {productSummaries.map((product) => (
          <li key={product.id}>
            <Link
              to={product.to}
              className="flex h-full items-center gap-3 rounded-2xl border border-brown-900/10 bg-white p-4 transition-colors hover:border-brown-900/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
            >
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-brown-900/10 bg-sand-50 text-brown-800">
                <product.icon size={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-brown-950">{product.name}</span>
                <span className="block text-xs text-brown-500">{product.builtFor}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProductsOverview;
