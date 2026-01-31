import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SellerProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user || user.role !== "SELLER") {
      navigate("/signin");
      return;
    }

    const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    const myProducts = allProducts.filter((p) => p.sellerEmail === user.email);


    const enrichedProducts = myProducts.map(p => ({
      ...p,
      stock: p.stock || Math.floor(Math.random() * 50) + 5,
      status: p.status || (Math.random() > 0.2 ? "Active" : "Inactive")
    }));

    setProducts(enrichedProducts);
    setFilteredProducts(enrichedProducts);
  }, [navigate]);

  useEffect(() => {
    let result = products;

    if (searchTerm) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterCategory !== "All") {
      result = result.filter(p => p.category === filterCategory);
    }

    setFilteredProducts(result);
  }, [searchTerm, filterCategory, products]);

  const handleDelete = (productId) => {
    if (!window.confirm("Delete this product?")) return;

    const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    const updatedAll = allProducts.filter((p) => p.id !== productId);
    localStorage.setItem("allProducts", JSON.stringify(updatedAll));

    const updatedLocal = products.filter((p) => p.id !== productId);
    setProducts(updatedLocal);
  };

  const getStatusBadge = (status) => {
    return status === "Active"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">📦 Products</h2>
          <p className="text-gray-500 text-sm">Manage your product catalog</p>
        </div>
        <button
          className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all flex items-center gap-2"
          onClick={() => navigate("/seller/add-product")}
        >
          <span>➕</span> Add Product
        </button>
      </div>


      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search items..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="px-4 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer min-w-[200px]"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
        </select>
      </div>


      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Product</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Category</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Price</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Stock</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-500">
                    <div className="text-4xl mb-2">🔍</div>
                    No products found
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <strong className="block text-gray-900 font-medium">{p.name}</strong>
                          <small className="text-gray-400 font-mono text-xs">SKU: {p.id.toString().slice(0, 6)}</small>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 font-medium">{p.category}</td>
                    <td className="py-4 px-6 text-gray-900 font-bold">₹{(p.price || 0).toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${p.stock < 10 ? 'text-red-500' : 'text-gray-600'}`}>{p.stock}</span>
                        {p.stock < 10 && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" title="Low Stock"></span>}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getStatusBadge(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100"
                          title="Edit"
                          onClick={() => navigate("/seller/add-product", { state: { product: p } })}
                        >
                          ✏️
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
                          title="Delete"
                          onClick={() => handleDelete(p.id)}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>


      <div className="flex items-center justify-between px-4 pb-8">
        <span className="text-sm text-gray-500">Showing {filteredProducts.length} of {products.length} products</span>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-gray-400 cursor-not-allowed bg-white" disabled>Previous</button>
          <button className="px-4 py-2 border border-blue-600 bg-blue-600 text-white rounded-lg font-medium shadow-sm">1</button>
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors bg-white">2</button>
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors bg-white">Next</button>
        </div>
      </div>
    </div>
  );
}
