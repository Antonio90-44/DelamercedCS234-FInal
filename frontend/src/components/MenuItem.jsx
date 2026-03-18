// MenuItem.jsx
// Antonio De la Merced
// 03/16/2026

import { Link } from "react-router-dom";

export default function MenuItem({ item }) {
  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:3000/menu/${item._id}`, { method: "DELETE" });
      window.location.reload(); 
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h3>{item.name}</h3>
      <p>{item.category} - ${item.price}</p>
      <p>{item.description}</p>
      <button onClick={handleDelete}>Delete</button>
      <Link to={`/edit/${item._id}`} style={{ marginLeft: "10px" }}>Edit</Link>
    </div>
  );
}