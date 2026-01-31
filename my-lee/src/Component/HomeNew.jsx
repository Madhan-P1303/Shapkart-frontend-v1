import { useNavigate } from "react-router-dom";
import { categories, categoryRoutes } from "./CategoryData";

const products = [
  { id: 1, category: "Audio", brand: "SoundMax", name: "Wireless Headphones Pro", price: 149.99, image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 2, category: "Audio", brand: "BoomBox", name: "Portable Bluetooth Speaker", price: 129.99, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80" },
  { id: 3, category: "Computer", brand: "TechPro", name: "Ultra Slim Laptop", price: 999.99, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80" },
  { id: 4, category: "Computer", brand: "GameTech", name: "Gaming Laptop", price: 1299.99, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80" },
  { id: 5, category: "Phone", brand: "MobileTech", name: "Smartphone X12", price: 799.99, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80" },
  { id: 6, category: "Phone", brand: "FlexTech", name: "Foldable Phone", price: 1299.99, image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=800&q=80" },
  { id: 7, category: "Wearable", brand: "FitTech", name: "Smart Watch Elite", price: 299.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80" },
  { id: 8, category: "Wearable", brand: "HealthMax", name: "Fitness Band", price: 99.99, image: "https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=800&q=80" },
  { id: 9, category: "Camera", brand: "PhotoPro", name: "DSLR Camera Pro", price: 899.99, image: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 10, category: "Camera", brand: "ActionX", name: "Action Camera", price: 299.99, image: "https://images.pexels.com/photos/274973/pexels-photo-274973.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 11, category: "Tablet", brand: "TabWorld", name: "Tablet Pro 12", price: 799.99, image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&q=80" },
  { id: 12, category: "Tablet", brand: "MiniTab", name: "Mini Tablet", price: 299.99, image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80" },
  { id: 13, category: "Gaming", brand: "GameX", name: "Gaming Console Pro", price: 499.99, image: "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 14, category: "Gaming", brand: "ComfortPlay", name: "Gaming Chair", price: 299.99, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&q=80" },
];

export default function HomeNew() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">


      <header className="h-20 bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">

          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <span className="text-2xl transition-transform group-hover:scale-110">📦</span>
            <span className="text-xl font-bold text-blue-600 tracking-tight">ShopKart</span>
          </div>


          <div className="hidden md:block flex-1 max-w-lg mx-8">
            <div className="relative">
              <input
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
                placeholder="Search products..."
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
            </div>
          </div>


          <button
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-full transition-colors shadow-sm"
            onClick={() => navigate("/home")}
          >
            Sign in / Sign up
          </button>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-12">


        <section className="relative overflow-hidden rounded-3xl bg-blue-600 text-white shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-90"></div>
          <div className="relative z-10 px-8 py-16 md:py-20 text-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Welcome to ShopKart</h1>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
              Discover amazing products at great prices
            </p>
          </div>

          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-400 opacity-20 rounded-full blur-3xl"></div>
        </section>


        <section>
          <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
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


        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">All Products</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((p) => (
              <div key={p.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">


                <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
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


                <div className="p-5 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h4 className="text-base font-semibold text-gray-900 line-clamp-2 mb-1">{p.name}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{p.category}</p>
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900">${p.price}</span>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm">
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center bg-white">
          <p className="text-sm text-gray-500">© 2026 ShopKart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
