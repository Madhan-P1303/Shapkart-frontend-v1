import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import { CartContext } from "../Component/CartProvider";


const staticComputerProducts = [
  {
    id: 1,
    name: "Ultra Slim Laptop",
    brand: "TechPro",
    price: 82999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    category: "computer",
  },
  {
    id: 2,
    name: "Gaming Laptop",
    brand: "GameTech",
    price: 107999,
    image: "https://images.unsplash.com/photo-1602080858428-57174f9431cf",
    category: "computer",
  },
  {
    id: 3,
    name: "All-in-One PC",
    brand: "OfficeMax",
    price: 74999,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    category: "computer",
  },
  {
    id: 4,
    name: "Desktop Computer",
    brand: "PowerPC",
    price: 66499,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
    category: "computer",
  },
  {
    id: 5,
    name: "Business Laptop",
    brand: "ThinkCore",
    price: 91499,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    category: "computer",
  },
  {
    id: 6,
    name: "Mini PC",
    brand: "CompactTech",
    price: 41499,
    image: "https://images.unsplash.com/photo-1593642533144-3d62aa4783ec",
    category: "computer",
  },
  {
    id: 7,
    name: "Workstation PC",
    brand: "ProStation",
    price: 132999,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2",
    category: "computer",
  },
  {
    id: 8,
    name: "Chromebook Laptop",
    brand: "ChromePlus",
    price: 33499,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    category: "computer",
  },
  {
    id: 9,
    name: "Student Laptop",
    brand: "EduTech",
    price: 53999,
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f",
    category: "computer",
  },
  {
    id: 10,
    name: "High-End Gaming PC",
    brand: "UltraGame",
    price: 157999,
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b",
    category: "computer",
  },
];

export default function Computer() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([...staticComputerProducts]);


  useEffect(() => {
    const sellerProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    const sellerComputerProducts = sellerProducts.filter(
      (p) => p.category?.toLowerCase() === "computer"
    );
    setProducts([...staticComputerProducts, ...sellerComputerProducts]);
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
            <h1 className="text-3xl font-bold text-gray-900">Computer</h1>
            <p className="text-gray-500 mt-1">Explore our best computer devices</p>
          </div>
          <span className="text-gray-500 text-sm font-medium bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
            {products.length} items
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.length === 0 ? (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-500">No computer products available.</p>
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
