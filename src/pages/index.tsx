import type { Product } from "../dto/Products";
import { PRODUCTS } from "../utils/Products";
import { capitalize, toLowerCaseSafe, truncate, formatPrice } from "../utils/textUtils";
import Image from "next/image";

export default function ProductList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-8">
      {PRODUCTS.map((product: Product) => (
        <div
          key={product.id}
          className="bg-white shadow-md rounded-2xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
        >
          
          {product.image && (
            <div className="overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={400}
                className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          )}

         
          <div className="p-5 flex flex-col justify-between h-56">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                {truncate(capitalize(product.name), 25)}
              </h2>
              <p className="text-sm text-gray-500 italic">
                {toLowerCaseSafe(product.brand)}
              </p>
              <p className="mt-2 text-pink-600 text-lg font-semibold">
                {formatPrice(product.price.amount, product.price.currency)}
              </p>
            </div>

            
            <div className="mt-4 flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  product.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {product.isActive ? "Disponible" : "Agotado"}
              </span>

              <button
                disabled={!product.isActive}
                className={`px-4 py-2 rounded-lg text-white font-medium transition 
                  ${
                    product.isActive
                      ? "bg-pink-500 hover:bg-pink-600 hover:shadow-lg hover:-translate-y-1"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
              >
                Agregar
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
