import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddPage from "./pages/AddPage";
import EditPage from "./pages/EditPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddPage />} />
        <Route path="/edit/:id" element={<EditPage />} />
      </Routes>
    </BrowserRouter>
  );
}