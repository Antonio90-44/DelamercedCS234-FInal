// MenuNav.jsx
import { Link } from "react-router-dom";

export default function MenuNav() {
  return (
    <nav className="menu-nav">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/add">Add Item</Link></li>
      </ul>
    </nav>
  );
}