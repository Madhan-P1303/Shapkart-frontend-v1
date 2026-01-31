import { useNavigate } from "react-router-dom";
import { CartContext } from "../Component/CartProvider";
import { useContext, useEffect, useState } from "react";
import Navbar from "../Component/Navbar";


const staticAudioProducts = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    brand: "SoundMax",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1518441982176-0a9b87f0d3f0",
    category: "audio",
  },
  {
    id: 2,
    name: "Noise Cancelling Headphones",
    brand: "AudioPlus",
    price: 20799,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1b1",
    category: "audio",
  },
  {
    id: 3,
    name: "Bluetooth Earbuds",
    brand: "BeatX",
    price: 8299,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df",
    category: "audio",
  },
  {
    id: 4,
    name: "Over-Ear Studio Headphones",
    brand: "StudioSound",
    price: 14999,
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
    category: "audio",
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    brand: "BoomBox",
    price: 10799,
    image: "https://images.unsplash.com/photo-1518441902117-f7a57087c9a9",
    category: "audio",
  },
  {
    id: 6,
    name: "Soundbar Speaker",
    brand: "HomeSound",
    price: 24999,
    image: "https://images.unsplash.com/photo-1592928302636-c83cf1e1c6a7",
    category: "audio",
  },
  {
    id: 7,
    name: "Gaming Headset",
    brand: "GameAudio",
    price: 12499,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440",
    category: "audio",
  },
  {
    id: 8,
    name: "True Wireless Earbuds",
    brand: "AirBeats",
    price: 9999,
    image: "https://images.unsplash.com/photo-1606220838315-056192d5e927",
    category: "audio",
  },
  {
    id: 9,
    name: "DJ Headphones",
    brand: "ProDJ",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    category: "audio",
  },
  {
    id: 10,
    name: "Smart Home Speaker",
    brand: "VoiceSound",
    price: 13299,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1b1",
    category: "audio",
  },
];

export default function Audio() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([...staticAudioProducts]);

  useEffect(() => {
    const sellerProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    const sellerFiltered = sellerProducts.filter(
      (p) => p.category?.toLowerCase() === "audio"
    );
    setProducts([...staticAudioProducts, ...sellerFiltered]);
  }, []);

  const addToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const exists = wishlist.find((p) => p.id === product.id);
    if (exists) {
      alert("Already in wishlist ❤️");
      return;
    }
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("Added to wishlist ❤️");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Audio</h1>
            <p className="text-gray-500 mt-1">Experience premium sound quality</p>
          </div>
          <span className="text-gray-500 text-sm font-medium bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
            {products.length} items
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.length === 0 ? (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-500">No audio products available.</p>
            </div>
          ) : (
            products.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">

                {/* Image */}
                <div
                  className="relative aspect-[4/3] bg-gray-100 overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/product`, { state: { product: product } })}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/200?text=No+Image"; }}
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-md text-xs font-bold text-gray-800 shadow-sm">
                    {product.brand || "Brand"}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h4
                      className="text-base font-semibold text-gray-900 line-clamp-2 mb-1 cursor-pointer hover:text-blue-600 transition-colors"
                      onClick={() => navigate(`/product`, { state: { product: product } })}
                    >
                      {product.name}
                    </h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{product.category}</p>
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-50 space-y-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm hover:shadow"
                        onClick={() => { addToCart(product); navigate("/cart"); }}
                      >
                        Buy Now
                      </button>
                      <button
                        className="w-full py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-red-300 hover:bg-red-50 hover:text-red-600 transition-colors"
                        onClick={() => addToWishlist(product)}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center bg-white">
          <p className="text-sm text-gray-500">© 2026 ShopKart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
