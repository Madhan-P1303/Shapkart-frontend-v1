import { useNavigate, useSearchParams } from "react-router-dom";
import { CartContext } from "./CartProvider";
import { useContext } from "react";
import Navbar from "./Navbar";
import { categories, categoryRoutes } from "./CategoryData";

const products = [
  { id: 1, category: "Audio", brand: "SoundMax", name: "Wireless Headphones Pro", price: 12499, image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 2, category: "Audio", brand: "BoomBox", name: "Portable Bluetooth Speaker", price: 9999, image: "https://images.unsplash.com/photo-1518441902117-f7a57087c9a9" },
  { id: 3, category: "Computer", brand: "TechPro", name: "Ultra Slim Laptop", price: 82999, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
  { id: 4, category: "Computer", brand: "GameTech", name: "Gaming Laptop", price: 107999, image: "https://images.unsplash.com/photo-1602080858428-57174f9431cf" },
  { id: 5, category: "Phone", brand: "MobileTech", name: "Smartphone X12", price: 66499, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
  { id: 6, category: "Phone", brand: "FlexTech", name: "Foldable Phone", price: 107999, image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7" },
  { id: 7, category: "Wearable", brand: "FitTech", name: "Smart Watch Elite", price: 24999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
  { id: 8, category: "Wearable", brand: "HealthMax", name: "Fitness Band", price: 7999, image: "https://images.unsplash.com/photo-1557935728-e6d1eaabe558" },
  { id: 9, category: "Camera", brand: "PhotoPro", name: "DSLR Camera Pro", price: 74999, image: "https://images.unsplash.com/photo-1519183071298-a2962eadcdb2" },
  { id: 10, category: "Camera", brand: "ActionX", name: "Action Camera", price: 24999, image: "https://images.unsplash.com/photo-1508898578281-774ac4893c0a" },
  { id: 11, category: "Tablet", brand: "TabWorld", name: "Tablet Pro 12", price: 66499, image: "https://images.unsplash.com/photo-1542751110-97427bbecf20" },
  { id: 12, category: "Tablet", brand: "MiniTab", name: "Mini Tablet", price: 24999, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
  { id: 13, category: "Gaming", brand: "GameX", name: "Gaming Console Pro", price: 41499, image: "https://images.unsplash.com/photo-1606813909355-d3c7c1db45d3" },
  { id: 14, category: "Gaming", brand: "ComfortPlay", name: "Gaming Chair", price: 24999, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6" },
];

export default function ProfileHome() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(searchQuery) ||
      product.brand.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery)
    );
  });
  const { addToCart } = useContext(CartContext);

  const addToWishlist = (product) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const exists = wishlist.find((item) => item.id === product.id);

    if (!exists) {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert("Added to Wishlist ❤️");
    } else {
      alert("Already in Wishlist");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-12">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-blue-600 text-white shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-90"></div>
          <div className="relative z-10 px-8 py-16 md:py-20 text-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Welcome to ShopKart</h1>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
              Discover amazing products, unbeatable deals, and a shopping experience designed just for you.
            </p>
          </div>
          {/* Decorative Circles */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-400 opacity-20 rounded-full blur-3xl"></div>
        </section>

        {/* CATEGORIES - Horizontal Scroll */}
        <section>
          <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              className="flex-shrink-0 px-6 py-2.5 bg-gray-900 text-white rounded-full text-sm font-medium shadow-md"
              onClick={() => navigate("/profilehome")}
            >
              All
            </button>
            {categories.filter(cat => cat !== 'All').map((cat) => (
              <button
                key={cat}
                className="flex-shrink-0 px-6 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-full text-sm font-medium hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all whitespace-nowrap"
                onClick={() => navigate(categoryRoutes[cat])}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* PRODUCTS GRID */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
            <span className="text-gray-500 text-sm font-medium bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
              {filteredProducts.length} items found
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <div key={p.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">

                  {/* Image Container */}
                  <div
                    className="relative aspect-[4/3] bg-gray-100 overflow-hidden cursor-pointer"
                    onClick={() => navigate("/product", { state: { product: p } })}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-md text-xs font-bold text-gray-800 shadow-sm">
                      {p.brand}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="mb-4">
                      <h4
                        className="text-base font-semibold text-gray-900 line-clamp-2 mb-1 cursor-pointer hover:text-blue-600 transition-colors"
                        onClick={() => navigate("/product", { state: { product: p } })}
                      >
                        {p.name}
                      </h4>
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{p.category}</p>
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-50 space-y-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-gray-900">₹{p.price.toLocaleString()}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm hover:shadow"
                          onClick={() => { addToCart(p); navigate("/cart"); }}
                        >
                          Buy Now
                        </button>
                        <button
                          className="w-full py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:border-red-300 hover:bg-red-50 hover:text-red-600 transition-colors"
                          onClick={() => addToWishlist(p)}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <div className="inline-block p-6 rounded-full bg-gray-50 mb-4">
                  <span className="text-4xl">🔍</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">No products found</h3>
                <p className="text-gray-500 mt-2 max-w-sm mx-auto">
                  We couldn't find any items matching "{searchQuery}". Try searching for something else.
                </p>
                <button
                  className="mt-6 px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
                  onClick={() => navigate("/profilehome")}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2026 ShopKart. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <span className="cursor-pointer hover:text-gray-900">Privacy Policy</span>
            <span className="cursor-pointer hover:text-gray-900">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
