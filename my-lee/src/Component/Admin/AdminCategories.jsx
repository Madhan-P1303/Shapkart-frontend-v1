import { useState } from "react";

export default function AdminCategories() {
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Electronics",
      sub: ["Mobiles", "Laptops", "Accessories"]
    },
    {
      id: 2,
      name: "Fashion",
      sub: ["Men", "Women", "Kids"]
    },
    {
      id: 3,
      name: "Home & Kitchen",
      sub: ["Furniture", "Cookware"]
    }
  ]);

  const [newCategory, setNewCategory] = useState("");

  const addCategory = () => {
    let categoryName = newCategory.trim();

    // If input is empty, ask the user via prompt
    if (!categoryName) {
      const userInput = window.prompt("Enter new category name:");
      if (!userInput || !userInput.trim()) return; // User cancelled or entered empty
      categoryName = userInput.trim();
    }

    setCategories([
      ...categories,
      {
        id: Date.now(),
        name: categoryName,
        sub: []
      }
    ]);
    setNewCategory("");
    // Removed alert to avoid annoyance, the visual update is enough feedback
  };

  const deleteCategory = (id) => {
    setCategories(categories.filter(cat => cat.id !== id));
  };

  const handleAddSubCategory = (categoryId) => {
    const subName = window.prompt("Enter new sub-category name:");
    if (!subName || !subName.trim()) return;

    setCategories(categories.map(cat =>
      cat.id === categoryId
        ? { ...cat, sub: [...cat.sub, subName.trim()] }
        : cat
    ));
  };

  const handleDeleteSubCategory = (categoryId, subIndex) => {
    if (!window.confirm("Are you sure you want to delete this sub-category?")) return;

    setCategories(categories.map(cat =>
      cat.id === categoryId
        ? { ...cat, sub: cat.sub.filter((_, index) => index !== subIndex) }
        : cat
    ));
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">📁 Category Management</h2>
        <p className="text-gray-500 text-sm">Manage product categories and sub-categories.</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
        <input
          type="text"
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter new category name..."
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addCategory()}
        />
        <button
          onClick={addCategory}
          className="px-6 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
        >
          ➕ Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(cat => (
          <div key={cat.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-slate-50 border-b border-gray-100 p-4 flex justify-between items-center">
              <strong className="text-lg text-slate-800">{cat.name}</strong>
              <button
                className="text-gray-400 hover:text-red-500 transition-colors"
                onClick={() => deleteCategory(cat.id)}
                title="Delete Category"
              >
                ❌
              </button>
            </div>

            <div className="p-4">
              <p className="text-xs uppercase text-gray-400 font-semibold mb-3 tracking-wider">Sub Categories</p>
              <ul className="space-y-2">
                {cat.sub.length === 0 && <li className="text-sm text-gray-400 italic">No sub categories</li>}
                {cat.sub.map((s, index) => (
                  <li key={index} className="flex items-center justify-between text-sm text-gray-600 group">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      {s}
                    </div>
                    <button
                      onClick={() => handleDeleteSubCategory(cat.id, index)}
                      className="text-gray-400 hover:text-red-500 transition-colors px-2"
                      title="Delete Sub-category"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-gray-50">
                <button
                  onClick={() => handleAddSubCategory(cat.id)}
                  className="text-sm text-blue-600 font-medium hover:underline"
                >
                  + Add Sub-category
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
