// EditPage.jsx
// Antonio De la Merced
// 03/16/2026

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import EditMenuForm from "../components/EditMenuForm";

export default function EditPage() {
  const { id } = useParams(); 
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/menu/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched item for editing:", data);
        setEditingItem(data);
      })
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div>
      <Header />
      <h2>Edit Menu Item</h2>
      <EditMenuForm editingItem={editingItem} />
      <Footer />
    </div>
  );
}