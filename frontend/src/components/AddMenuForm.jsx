// AddMenuForm.jsx
// Antonio De la Merced
// 03/16/2026

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AddMenuForm({ editingItem, setEditingItem }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setCategory(editingItem.category);
      setPrice(editingItem.price);
      setDescription(editingItem.description);
      setAvailable(editingItem.available);
    }
  }, [editingItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const menuItem = { name, category, price, description, available };

    try {
      let res;
      if (editingItem) {
        
        res = await fetch(`http://localhost:3000/menu/${editingItem.id}`, {
          method: "PUT",
          headers: 
            { "Content-Type": "application/json" },
          body: JSON.stringify(menuItem),
        });
      } else {
        
        res = await fetch("http://localhost:3000/menu", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(menuItem),
        });
      }

      const data = await res.json();
      console.log(editingItem ? "Menu item updated:" : "Menu item added:", data);

      
      setName("");
      setCategory("");
      setPrice("");
      setDescription("");
      setAvailable(true);

      if (setEditingItem) setEditingItem(null); 

      navigate("/");
    } catch (err) {
      console.error("Error submitting menu item:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "0 auto" }}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label>
        Category:
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select a category</option>
          <option value="Appetizer">Appetizer</option>
          <option value="Drinks">Drinks</option>
          <option value="Main">Main</option>
          <option value="Dessert">Dessert</option>
        </select>
      </label>

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label>
        Available:
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
        />
      </label>

      <button type="submit">
        {editingItem ? "Update Menu Item" : "Add Menu Item"}
      </button>
    </form>
  );
}