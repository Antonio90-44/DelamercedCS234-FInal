// MenuList.jsx
//Antonio De la Merced
//03/16/2026
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import MenuItem from "./MenuItem";

export default function MenuList() {
  const [category, setCategory] = useState("");
  const { data, loading, error, refetch } = useFetch(
    `http://localhost:3000/menu${category ? `?category=${category}` : ""}`
  );

  if (loading) return <p>Loading menu items...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data || data.length === 0) return <p>No menu items found.</p>;

  return (
    <>
      <h2>Menu</h2>

      <label>
        Filter by category:{" "}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          <option value="Appetizer">Appetizer</option>
          <option value="Main">Main</option>
          <option value="Dessert">Dessert</option>
          <option value="Drinks">Drinks</option>
        </select>
      </label>

      <div className="menuList">
        {data.map((item) => (
          <MenuItem key={item._id} item={item} onDelete={refetch} />
        ))}
      </div>
    </>
  );
}