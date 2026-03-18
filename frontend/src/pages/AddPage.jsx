// AddPage.jsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AddMenuForm from "../components/AddMenuForm";

export default function AddPage() {
  const { id } = useParams(); 
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    if (id) {
     
      fetch(`http://localhost:3000/menu/${id}`)
        .then(res => res.json())
        .then(data => setEditingItem(data))
        .catch(err => console.error(err));
    }
  }, [id]);

  return (
    <div>
      <Header />
      <h2>{id ? "Edit Menu Item" : "Add Menu Item"}</h2>
      <AddMenuForm editingItem={editingItem} setEditingItem={setEditingItem} />
      <Footer />
    </div>
  );
}