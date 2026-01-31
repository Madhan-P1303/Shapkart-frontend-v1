import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const navigate = useNavigate();
  const [seller, setSeller] = useState(null);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    category: "computer",
    rating: 4.5,
    description: "",
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user || user.role !== "SELLER") {
      navigate("/signin");
      return;
    }
    setSeller(user);
  }, [navigate]);

  if (!seller) return null;

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!product.name || !product.price || !product.category) {
      alert("Please fill all required fields");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: product.name,
      price: Number(product.price),
      image: product.image,
      category: product.category.toLowerCase(),
      rating: Number(product.rating),
      description: product.description,
      sellerEmail: seller.email,
      orders: 0,
      createdAt: new Date().toISOString(),
    };


    const sellerKey = `products_${seller.email}`;
    const sellerProducts =
      JSON.parse(localStorage.getItem(sellerKey)) || [];

    sellerProducts.push(newProduct);
    localStorage.setItem(sellerKey, JSON.stringify(sellerProducts));


    const allProducts =
      JSON.parse(localStorage.getItem("allProducts")) || [];

    allProducts.push(newProduct);
    localStorage.setItem("allProducts", JSON.stringify(allProducts));

    alert("Product added successfully!");
    navigate("/seller/dashboard");
  };

  return (
    <div className="sk-profile-page">
      <div className="sk-profile-content">
        <h2>Add New Product</h2>

        <div className="sk-profile-card">
          <label>Product Name</label>
          <input
            name="name"
            value={product.name}
            onChange={handleChange}
          />

          <label>Price</label>
          <input
            name="price"
            type="number"
            value={product.price}
            onChange={handleChange}
          />

          <label>Image URL</label>
          <input
            name="image"
            value={product.image}
            onChange={handleChange}

          />

          <label>Category</label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
          >
            <option value="computer">Computer</option>
            <option value="phone">Phone</option>
            <option value="audio">Audio</option>
            <option value="camera">Camera</option>
            <option value="tablet">Tablet</option>
            <option value="gaming">Gaming</option>
            <option value="wearable">Wearable</option>
          </select>

          <label>Rating</label>
          <input
            name="rating"
            type="number"
            step="0.1"
            value={product.rating}
            onChange={handleChange}
          />

          <label>Description</label>
          <textarea
            name="description"
            rows="3"
            value={product.description}
            onChange={handleChange}
          />

          <button
            className="sk-profile-btn-primary"
            onClick={handleSave}
          >
            Save Product
          </button>
        </div>
      </div>
    </div>
  );
}
