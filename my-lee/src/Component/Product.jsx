import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { useContext } from "react";
import { CartContext } from "./CartProvider";

export default function Product() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useContext(CartContext);

  const product = location.state?.product;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h2>
        <button
          onClick={() => navigate("/profilehome")}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          className="group flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors font-medium"
          onClick={() => navigate(-1)}
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">


            <div className="p-8 lg:p-12 bg-gray-50 flex items-center justify-center">
              <div className="relative w-full aspect-square max-w-lg mx-auto rounded-2xl overflow-hidden shadow-lg bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>


            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full mb-2">
                  {product.category}
                </span>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h2>
                <p className="text-gray-500 font-medium">Brand: <span className="text-gray-900">{product.brand}</span></p>
              </div>

              <div className="my-6">
                <h3 className="text-4xl font-bold text-blue-600 mb-2">
                  ₹{product.price.toLocaleString()}
                </h3>
                <p className="text-green-600 text-sm font-medium">Include all taxes</p>
              </div>

              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                {product.description ||
                  "This is a premium quality product with excellent performance and durability. Perfect for daily and professional use."}
              </p>


              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-blue-500">✨</span> Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {["High performance build", "Latest tech support", "Energy efficient", "1 Year Warranty"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span> {feat}
                    </li>
                  ))}
                </ul>
              </div>


              <div className="bg-gray-50 rounded-xl p-5 mb-8 border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase text-gray-500">Specifications</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Model</span>
                    <span className="font-medium text-gray-900">{product.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500">Brand</span>
                    <span className="font-medium text-gray-900">{product.brand}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Warranty</span>
                    <span className="font-medium text-gray-900">1 Year Manufacturer</span>
                  </div>
                </div>
              </div>


              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <button
                  className="flex-1 py-4 px-6 bg-white border-2 border-blue-600 text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-all active:scale-95 text-lg"
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                >
                  🛒 Add to Cart
                </button>

                <button
                  className="flex-1 py-4 px-6 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all active:scale-95 text-lg"
                  onClick={() => {
                    addToCart(product);
                    navigate("/checkout", {
                      state: { items: [{ ...product, qty: 1 }] },
                    });
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
