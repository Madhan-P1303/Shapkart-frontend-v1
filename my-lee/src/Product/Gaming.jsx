import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import { CartContext } from "../Component/CartProvider";


const staticGamingProducts = [
  {
    id: 1,
    name: "Gaming Console Pro",
    brand: "GameX",
    price: 41499,
    image: "https://images.unsplash.com/photo-1606813909355-d3c7c1db45d3",
    category: "gaming",
  },
  {
    id: 2,
    name: "Next-Gen Gaming Console",
    brand: "NextPlay",
    price: 49999,
    image: "https://images.unsplash.com/photo-1606813909355-d3c7c1db45d3",
    category: "gaming",
  },
  {
    id: 3,
    name: "Gaming Controller",
    brand: "ControlPro",
    price: 5899,
    image: "https://images.unsplash.com/photo-1605902711622-cfb43c44367f",
    category: "gaming",
  },
  {
    id: 4,
    name: "Mechanical Gaming Keyboard",
    brand: "KeyMaster",
    price: 10799,
    image: "https://images.unsplash.com/photo-1593642634367-d91a135587b5",
    category: "gaming",
  },
  {
    id: 5,
    name: "RGB Gaming Mouse",
    brand: "SpeedX",
    price: 4999,
    image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae",
    category: "gaming",
  },
  {
    id: 6,
    name: "Gaming Headset",
    brand: "SoundStrike",
    price: 12499,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440",
    category: "gaming",
  },
  {
    id: 7,
    name: "VR Headset",
    brand: "VirtualPlay",
    price: 33499,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620",
    category: "gaming",
  },
  {
    id: 8,
    name: "Racing Wheel Controller",
    brand: "DriveX",
    price: 20799,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
    category: "gaming",
  },
  {
    id: 9,
    name: "Gaming Chair",
    brand: "ComfortPlay",
    price: 24999,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6",
    category: "gaming",
  },
  {
    id: 10,
    name: "Handheld Gaming Console",
    brand: "PocketPlay",
    price: 28999,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    category: "gaming",
  },
];

export default function Gaming() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([...staticGamingProducts]);


  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    const sellerProducts = storedProducts.filter(
      (p) => p.category?.toLowerCase() === "gaming"
    );
    setProducts([...staticGamingProducts, ...sellerProducts]);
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
            <h1 className="text-3xl font-bold text-gray-900">Gaming</h1>
            <p className="text-gray-500 mt-1">Level up your game</p>
          </div>
          <span className="text-gray-500 text-sm font-medium bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
            {products.length} items
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.length === 0 ? (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-500">No gaming products available.</p>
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
