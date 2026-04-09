import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">Technova</div>

      <nav>
        <ul className="menu">
          <li>Início</li>
          <li>Serviços</li>
          <li>Sobre</li>
          <li>Contato</li>
        </ul>
      </nav>
    </header>
  );
}