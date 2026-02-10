import { useEffect, useState } from "react";

export default function SellerInventory() {
  const [search, setSearch] = useState("");
  const [inventory, setInventory] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [newStock, setNewStock] = useState("");

  useEffect(() => {
    const demoInventory = [
      { id: 1, product: "Ultra Slim Laptop", stock: 12, threshold: 5, category: "Electronics", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=150&q=80" },
      { id: 2, product: "Bluetooth Speaker", stock: 4, threshold: 5, category: "Audio", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=150&q=80" },
      { id: 3, product: "Wireless Headphones", stock: 18, threshold: 8, category: "Audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&q=80" },
      { id: 4, product: "Smart Watch", stock: 2, threshold: 5, category: "Wearable", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&q=80" },
      { id: 5, product: "Gaming Mouse", stock: 0, threshold: 10, category: "Accessories", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=150&q=80" },
    ];
    setInventory(demoInventory);
  }, []);

  const filteredInventory = inventory.filter((i) =>
    i.product.toLowerCase().includes(search.toLowerCase())
  );

  const getStockStatus = (stock, threshold) => {
    if (stock === 0) return { label: "Out of Stock", class: "bg-red-100 text-red-700" };
    if (stock <= threshold) return { label: "Low Stock", class: "bg-orange-100 text-orange-700" };
    return { label: "Healthy", class: "bg-green-100 text-green-700" };
  };

  const handleUpdateClick = (item) => {
    setSelectedItem(item);
    setNewStock(item.stock);
  };

  const handleStockSave = () => {
    if (newStock < 0) return;
    const updatedInventory = inventory.map((item) =>
      item.id === selectedItem.id ? { ...item, stock: Number(newStock) } : item
    );
    setInventory(updatedInventory);
    setSelectedItem(null);
    setNewStock("");
  };

  return (
    <div className="flex flex-col gap-6 relative">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">🏭 Inventory Management</h2>
          <p className="text-gray-500 text-sm">Monitor stock levels and replenish alerts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
          <span className="text-gray-500 text-sm mb-1">Total Items</span>
          <strong className="text-4xl font-bold text-gray-900">{inventory.length}</strong>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
          <span className="text-gray-500 text-sm mb-1">Low Stock Items</span>
          <strong className="text-4xl font-bold text-orange-600">
            {inventory.filter(i => i.stock <= i.threshold && i.stock > 0).length}
          </strong>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
          <span className="text-gray-500 text-sm mb-1">Out of Stock</span>
          <strong className="text-4xl font-bold text-red-600">
            {inventory.filter(i => i.stock === 0).length}
          </strong>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="px-4 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer text-gray-600 min-w-[150px]">
          <option>All Status</option>
          <option>Low Stock</option>
          <option>Out of Stock</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Product Name</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Category</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Current Stock</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Threshold</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredInventory.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-500">No inventory found</td>
                </tr>
              ) : (
                filteredInventory.map((item) => {
                  const status = getStockStatus(item.stock, item.threshold);
                  return (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-900 font-medium">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.product}
                            className="w-10 h-10 rounded-lg object-cover border border-gray-100"
                          />
                          <span>{item.product}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">{item.category}</td>
                      <td className="py-4 px-6 text-gray-900 font-medium">
                        {item.stock} units
                      </td>
                      <td className="py-4 px-6 text-gray-500">{item.threshold} units</td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${status.class}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <button
                          onClick={() => handleUpdateClick(item)}
                          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all active:scale-95"
                          title="Update Stock"
                        >
                          Update Stock
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>


      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform transition-all scale-100">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">Update Stock</h3>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full p-1 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
                <div className="text-gray-900 font-semibold text-lg">{selectedItem.product}</div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">New Stock Quantity</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setNewStock(Math.max(0, Number(newStock) - 1))}
                    className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 active:bg-gray-100 text-gray-600 transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="0"
                    className="flex-1 text-center font-bold text-xl py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                  />
                  <button
                    onClick={() => setNewStock(Number(newStock) + 1)}
                    className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 active:bg-gray-100 text-gray-600 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleStockSave}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
