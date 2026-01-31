import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { CartContext } from "./CartProvider";

export default function Shopping() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useContext(CartContext);
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleSelect = (item) => {
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const subtotal = selectedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const proceedToCheckout = () => {
    if (selectedItems.length === 0) {
      alert("Please select at least one product");
      return;
    }
    navigate("/checkout", { state: { items: selectedItems } });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          className="group flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors font-medium"
          onClick={() => navigate("/profilehome")}
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Continue Shopping
        </button>

        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Shopping Cart <span className="text-gray-400 font-medium text-lg">({cartItems.length} items)</span></h2>

        <div className="flex flex-col lg:flex-row gap-8 items-start">


          <div className="flex-1 w-full space-y-4">
            {cartItems.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-gray-300">
                <div className="text-6xl mb-4">🛒</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty</h3>
                <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
                <button
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={() => navigate("/profilehome")}
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const isSelected = selectedItems.some((i) => i.id === item.id);
                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-xl p-4 sm:p-6 shadow-sm border transition-all cursor-pointer group hover:shadow-md ${isSelected ? "border-blue-500 ring-1 ring-blue-500 bg-blue-50/10" : "border-gray-200"}`}
                    onClick={() => toggleSelect(item)}
                  >
                    <div className="flex items-center gap-4 sm:gap-6">

                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? "bg-blue-500 border-blue-500" : "border-gray-300 group-hover:border-blue-400"}`}>
                        {isSelected && <span className="text-white text-xs font-bold">✓</span>}
                      </div>


                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>


                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-900 truncate">{item.name}</h4>
                        <p className="text-sm text-gray-500 mb-1">{item.brand}</p>
                        <p className="text-lg font-bold text-blue-600">₹{item.price.toLocaleString()}</p>
                      </div>


                      <div className="flex flex-col items-end gap-4" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-200">
                          <button
                            className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm text-gray-600 hover:text-blue-600 font-bold disabled:opacity-50"
                            onClick={() => decreaseQty(item.id)}
                          >
                            −
                          </button>
                          <span className="w-4 text-center text-sm font-semibold">{item.qty}</span>
                          <button
                            className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm text-gray-600 hover:text-blue-600 font-bold"
                            onClick={() => increaseQty(item.id)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1 transition-colors"
                          onClick={() => {
                            removeFromCart(item.id);
                            setSelectedItems((prev) => prev.filter((i) => i.id !== item.id));
                          }}
                        >
                          <span>🗑</span> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>


          {cartItems.length > 0 && (
            <div className="w-full lg:w-96 sticky top-24">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h4 className="font-bold text-lg text-gray-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h4>

                {selectedItems.length === 0 ? (
                  <div className="text-center py-6 text-gray-500 text-sm bg-gray-50 rounded-lg mb-6">
                    Select items to view total
                  </div>
                ) : (
                  <div className="space-y-4 mb-6">
                    {selectedItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm text-gray-600">
                        <span className="truncate max-w-[180px]">{item.name} <span className="text-gray-400">x{item.qty}</span></span>
                        <span className="font-medium">₹{(item.price * item.qty).toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="h-px bg-gray-100 my-4"></div>
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Tax (8%)</span>
                      <span className="font-medium">₹{tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Shipping</span>
                      <span>FREE</span>
                    </div>
                    <div className="h-px bg-gray-100 my-4"></div>
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                      <span>Total</span>
                      <span>₹{total.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                <button
                  className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all transform active:scale-95 ${selectedItems.length > 0
                    ? "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xl"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  onClick={proceedToCheckout}
                  disabled={selectedItems.length === 0}
                >
                  Proceed to Checkout
                </button>

                <p className="text-xs text-center text-gray-400 mt-4">
                  🔒 Secure Checkout powered by ShopKart
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
