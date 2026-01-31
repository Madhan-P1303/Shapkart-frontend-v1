import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function SellerAddProduct() {
    const navigate = useNavigate();
    const location = useLocation();
    const [step, setStep] = useState(1);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        type: "new",
        name: "",
        brand: "",
        origin: "India",
        category: "",
        subCategory: "",
        description: "",
        attributes: {},
        images: [],
        mrp: "",
        sellingPrice: "",
        stock: "",
        sku: "",
        fulfillment: "seller",
    });

    useEffect(() => {
        if (location.state && location.state.product) {
            const p = location.state.product;
            setIsEditMode(true);
            setEditingId(p.id);
            setFormData({
                type: "existing",
                name: p.name || "",
                brand: p.brand || "",
                origin: p.origin || "India",
                category: p.category || "",
                subCategory: p.subCategory || "",
                description: p.description || "",
                attributes: p.attributes || {},
                images: p.image ? [p.image] : [],
                mrp: p.mrp || (p.price * 1.2).toFixed(0),
                sellingPrice: p.price || "",
                stock: p.stock || "",
                sku: p.id || "",
                fulfillment: "seller",
            });
        }
    }, [location.state]);

    const categories = {
        Audio: ["Headphones", "Speakers", "Earbuds"],
        Computer: ["Laptops", "Desktops", "Monitors"],
        Phone: ["Smartphones", "Accessories", "Chargers"],
        Wearable: ["Smartwatches", "Fitness Bands", "VR Headsets"],
        Camera: ["DSLR", "Mirrorless", "Action Cameras"],
        Tablet: ["iPad", "Android Tablets", "E-readers"],
        Gaming: ["Consoles", "Games", "Controllers"],
    };


    const commissionRates = {
        Audio: 10,
        Computer: 8,
        Phone: 7,
        Wearable: 12,
        Camera: 9,
        Tablet: 8,
        Gaming: 10,
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        files.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, images: [...prev.images, reader.result] }));
            };
            reader.readAsDataURL(file);
        });
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const calculateDiscount = () => {
        if (!formData.mrp || !formData.sellingPrice) return 0;
        return Math.round(((formData.mrp - formData.sellingPrice) / formData.mrp) * 100);
    };

    const calculateCommission = () => {
        const price = parseFloat(formData.sellingPrice) || 0;
        const rate = commissionRates[formData.category] || 10;
        const fee = Math.round((price * rate) / 100);
        const payout = price - fee;
        return { rate, fee, payout };
    };

    const submitProduct = () => {
        const { fee, payout } = calculateCommission();
        const productData = {
            id: isEditMode ? editingId : Date.now(),
            name: formData.name,
            brand: formData.brand,
            price: parseFloat(formData.sellingPrice),
            image: formData.images[0] || "https://via.placeholder.com/200",
            category: formData.category,
            sellerEmail: JSON.parse(localStorage.getItem("currentUser"))?.email || "unknown",
            rating: isEditMode ? (location.state?.product?.rating || 0) : 0,
            stock: parseInt(formData.stock),
            status: "Active",
            commissionFee: fee,
            netPayout: payout,

            origin: formData.origin,
            subCategory: formData.subCategory,
            description: formData.description,
            attributes: formData.attributes,
            mrp: formData.mrp,
        };

        const existingProducts = JSON.parse(localStorage.getItem("allProducts")) || [];

        if (isEditMode) {
            const index = existingProducts.findIndex(p => p.id === editingId);
            if (index !== -1) {
                existingProducts[index] = { ...existingProducts[index], ...productData };
                localStorage.setItem("allProducts", JSON.stringify(existingProducts));
                alert("Product Updated Successfully! 🚀");
            } else {
                alert("Error: Product not found for update.");
            }
        } else {
            existingProducts.push(productData);
            localStorage.setItem("allProducts", JSON.stringify(existingProducts));
            alert("Product Listed Successfully! 🚀");
        }

        navigate("/seller/products");
    };


    const renderStep1 = () => (
        <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-2">🆔 Product Identity</h3>
            <p className="text-gray-500 mb-8">Tell us what you're selling. Accurate details help customers find your product.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <label className={`cursor-pointer border-2 rounded-xl p-4 flex gap-4 transition-all hover:bg-gray-50 ${formData.type === "new" ? "border-blue-600 bg-blue-50/30" : "border-gray-200"}`}>
                    <input type="radio" name="type" value="new" checked={formData.type === "new"} onChange={handleInputChange} className="mt-1" />
                    <div>
                        <strong className="block text-gray-900">New Listing</strong>
                        <p className="text-sm text-gray-500 mt-1">Create a brand new product catalog entry.</p>
                    </div>
                </label>
                <label className={`cursor-pointer border-2 rounded-xl p-4 flex gap-4 transition-all hover:bg-gray-50 ${formData.type === "existing" ? "border-blue-600 bg-blue-50/30" : "border-gray-200"}`}>
                    <input type="radio" name="type" value="existing" checked={formData.type === "existing"} onChange={handleInputChange} className="mt-1" />
                    <div>
                        <strong className="block text-gray-900">Map to Existing</strong>
                        <p className="text-sm text-gray-500 mt-1">Sell a product already in the ShopKart catalog.</p>
                    </div>
                </label>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name <span className="text-red-500">*</span></label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Nike Air Max Sc 2024"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
                <small className="text-gray-400 mt-1 block">Include brand, model, and key features.</small>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Brand</label>
                    <input
                        type="text"
                        name="brand"
                        value={formData.brand}
                        onChange={handleInputChange}
                        placeholder="Search brand..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Country of Origin</label>
                    <select
                        name="origin"
                        value={formData.origin}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                    >
                        <option value="India">India</option>
                        <option value="USA">USA</option>
                        <option value="China">China</option>
                        <option value="Vietnam">Vietnam</option>
                    </select>
                </div>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-2">📂 Category & Attributes</h3>
            <p className="text-gray-500 mb-8">Classify your product correctly for better visibility.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                    >
                        <option value="">Select Category</option>
                        {Object.keys(categories).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Sub-Category</label>
                    <select
                        name="subCategory"
                        value={formData.subCategory}
                        onChange={handleInputChange}
                        disabled={!formData.category}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white disabled:bg-gray-100 disabled:text-gray-400"
                    >
                        <option value="">Select Sub-Category</option>
                        {formData.category && categories[formData.category].map(sub => (
                            <option key={sub} value={sub}>{sub}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Product Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="5"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                    placeholder="Describe main features, specs, and benefits..."
                ></textarea>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-2">📸 Media Gallery</h3>
            <p className="text-gray-500 mb-8">Add at least 3 high-quality images. First image will be the cover.</p>

            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center transition-all hover:border-blue-500 hover:bg-blue-50 group cursor-pointer relative mb-8">
                <input
                    type="file"
                    multiple
                    id="file-upload"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept="image/*"
                />
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">☁️</span>
                <p className="text-gray-800 font-medium mb-1"><strong>Click to upload</strong> or drag and drop</p>
                <small className="text-gray-400">SVG, PNG, JPG or GIF (max. 3MB)</small>
            </div>

            {formData.images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.images.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 group">
                            <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                            {idx === 0 && <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">Cover</span>}
                            <button
                                className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                                onClick={() => {
                                    const newImgs = formData.images.filter((_, i) => i !== idx);
                                    setFormData({ ...formData, images: newImgs });
                                }}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderStep4 = () => {
        const { rate, fee, payout } = calculateCommission();

        return (
            <div className="animate-fadeIn">
                <h3 className="text-xl font-bold text-gray-800 mb-2">💰 Offer & Inventory</h3>
                <p className="text-gray-500 mb-8">Set your price and manage how you fulfill orders.</p>

                <div className="bg-gray-50 rounded-2xl p-6 mb-6 border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">MRP (₹)</label>
                            <input type="number" name="mrp" value={formData.mrp} onChange={handleInputChange} placeholder="2999" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-center" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Your Selling Price (₹) <span className="text-red-500">*</span></label>
                            <input type="number" name="sellingPrice" value={formData.sellingPrice} onChange={handleInputChange} placeholder="1999" className="w-full px-4 py-2.5 rounded-lg border-2 border-green-500 bg-white text-center font-bold text-green-700" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">SKU ID</label>
                            <input type="text" name="sku" value={formData.sku} onChange={handleInputChange} placeholder="Auto-generated" className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-center bg-gray-100" readOnly />
                        </div>
                    </div>


                    {formData.sellingPrice && (
                        <div className="bg-white rounded-xl border border-blue-100 p-5 shadow-sm mb-6">
                            <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                                <span>📊</span> Revenue Calculator
                            </h4>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Selling Price</span>
                                    <span>₹{parseFloat(formData.sellingPrice).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Commission Fee ({rate}%) <span className="text-xs text-gray-400 bg-gray-100 px-1 rounded ml-1">{formData.category || "General"}</span></span>
                                    <span className="text-red-500">- ₹{fee.toLocaleString()}</span>
                                </div>
                                <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-lg text-green-700">
                                    <span>Net Payout</span>
                                    <span>₹{payout.toLocaleString()}</span>
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 mt-2 text-center">
                                * Payout is initiated after the return period is over.
                            </p>
                        </div>
                    )}


                    {formData.mrp && formData.sellingPrice && (
                        <div className="text-center bg-green-100 text-green-800 py-2 rounded-lg text-sm font-medium border border-green-200">
                            You are offering a <strong>{calculateDiscount()}% Discount</strong> to customers
                        </div>
                    )}
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Stock Quantity</label>
                    <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} placeholder="e.g. 50" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500" />
                </div>
            </div>
        );
    };

    const renderStep5 = () => {
        const { fee, payout } = calculateCommission();
        return (
            <div className="animate-fadeIn">
                <h3 className="text-xl font-bold text-gray-800 mb-2">✅ Review & Submit</h3>
                <p className="text-gray-500 mb-8">Double check your listing appearance and margins.</p>

                <div className="flex flex-col md:flex-row gap-8 items-start">

                    <div className="w-full md:w-1/3">
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 transform scale-95 origin-top">
                            <div className="bg-gray-900 text-white px-4 py-3 text-center text-sm font-medium">
                                Mobile Preview
                            </div>
                            <div className="p-4">
                                <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
                                    {formData.images[0] ? <img src={formData.images[0]} alt="Main" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg mb-1 leading-tight">{formData.name || "Product Name"}</h4>
                                    <div className="text-yellow-500 text-xs mb-2">⭐⭐⭐⭐⭐ (0)</div>
                                    <div className="flex items-baseline gap-2 mb-2">
                                        <span className="text-xl font-bold text-gray-900">₹{formData.sellingPrice || "0"}</span>
                                        <span className="text-sm text-gray-400 line-through">₹{formData.mrp}</span>
                                        <span className="text-xs text-green-600 font-bold">{calculateDiscount()}% off</span>
                                    </div>
                                    <div className={`text-xs font-semibold ${formData.stock > 0 ? "text-green-600" : "text-red-500"}`}>
                                        Currently {formData.stock > 0 ? "In Stock" : "Unavailable"}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="flex-1 w-full space-y-4">
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                            <h4 className="font-bold text-gray-800 mb-4">Listing Health Check</h4>
                            <ul className="space-y-3">
                                <li className={`flex items-center gap-2 text-sm ${formData.name ? "text-green-700" : "text-gray-400"}`}>{formData.name ? "✅" : "⚪"} Product Name</li>
                                <li className={`flex items-center gap-2 text-sm ${formData.category ? "text-green-700" : "text-gray-400"}`}>{formData.category ? "✅" : "⚪"} Category Selected</li>
                                <li className={`flex items-center gap-2 text-sm ${formData.images.length >= 1 ? "text-green-700" : "text-gray-400"}`}>{formData.images.length >= 1 ? "✅" : "⚪"} At least 1 Image ({formData.images.length})</li>
                                <li className={`flex items-center gap-2 text-sm ${formData.sellingPrice ? "text-green-700" : "text-gray-400"}`}>{formData.sellingPrice ? "✅" : "⚪"} Price Set</li>
                            </ul>
                        </div>

                        <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                            <h4 className="font-bold text-blue-800 mb-4">Financial Summary</h4>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-500">Listed Price</p>
                                    <p className="font-semibold text-gray-900">₹{formData.sellingPrice}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Commission</p>
                                    <p className="font-semibold text-red-500">- ₹{fee}</p>
                                </div>
                                <div className="col-span-2 pt-2 border-t border-blue-200">
                                    <p className="text-gray-500">Est. Payout per unit</p>
                                    <p className="font-bold text-xl text-green-700">₹{payout}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col min-h-[85vh]">


                <div className="bg-slate-900 text-white p-8 pb-32 relative overflow-hidden">
                    <div className="relative z-10 text-center">
                        <h2 className="text-2xl font-bold mb-2">{isEditMode ? "Edit Product" : "Add New Product"}</h2>
                        <p className="text-slate-400 text-sm">{isEditMode ? "Update your product details" : "Follow the steps to list your product on ShopKart"}</p>
                    </div>

                    <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-x-10 -translate-y-10"></div>
                    <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-500 opacity-10 rounded-full translate-x-10 translate-y-10 blur-xl"></div>
                </div>


                <div className="px-8 -mt-8 relative z-20 mb-8">
                    <div className="bg-white rounded-2xl shadow-lg p-6 flex justify-between relative max-w-2xl mx-auto">

                        <div className="absolute top-1/2 left-10 right-10 h-1 bg-gray-100 -z-0 -translate-y-1/2 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                                style={{ width: `${((step - 1) / 4) * 100}%` }}
                            ></div>
                        </div>

                        {[1, 2, 3, 4, 5].map(s => (
                            <div key={s} className="relative z-10 flex flex-col items-center gap-2">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-4 
                                    ${step > s ? 'bg-blue-500 border-blue-500 text-white scale-100' :
                                            step === s ? 'bg-white border-blue-500 text-blue-600 scale-110 shadow-lg' :
                                                'bg-gray-100 border-white text-gray-400 scale-100'}`}
                                >
                                    {step > s ? '✓' : s}
                                </div>
                                <span className={`text-[10px] uppercase font-bold tracking-wider transition-colors duration-300 ${step >= s ? 'text-gray-800' : 'text-gray-300'}`}>
                                    {["Identity", "Attributes", "Media", "Offer", "Review"][s - 1]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="px-8 md:px-16 py-8 flex-1">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}
                    {step === 4 && renderStep4()}
                    {step === 5 && renderStep5()}
                </div>


                <div className="bg-gray-50 border-t border-gray-200 p-6 px-8 md:px-16 flex items-center justify-between">
                    {step > 1 ? (
                        <button
                            className="px-6 py-2.5 text-gray-600 font-bold hover:bg-gray-200 rounded-lg transition-colors"
                            onClick={prevStep}
                        >
                            Back
                        </button>
                    ) : <div></div>}

                    <div className="flex gap-4">
                        <button className="px-6 py-2.5 text-gray-500 font-medium hover:text-gray-800 transition-colors">
                            Save Draft
                        </button>

                        {step < 5 ? (
                            <button
                                className="px-8 py-2.5 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
                                onClick={nextStep}
                            >
                                Next Step →
                            </button>
                        ) : (
                            <button
                                className="px-8 py-2.5 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 hover:shadow-lg transition-all flex items-center gap-2"
                                onClick={submitProduct}
                            >
                                <span>🚀</span> {isEditMode ? "Update Product" : "Submit Listing"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
