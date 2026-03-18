//Antonio De la Merced
//03/16/2026

import MenuNav from "./MenuNav";

export default function Header() {
  return (
    <header>
      <div className="header-content">
        <img src="../images/logo.png" className="logo" alt="CroissantCat Logo"/>
        <h1>CroissantCat Cuisine</h1>
        <img src="../images/logo.png" className="logo" alt="CroissantCat Logo"/>
      </div>
      <MenuNav />
    </header>
  );
}