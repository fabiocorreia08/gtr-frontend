import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();
  const username = localStorage.getItem("loggedUser");

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/");
  };

  return (
    <div className="header-wrapper">
      <header className="header">
        <div className="header-left">
          <h1>GTR</h1>
          <p>Gestão do Trabalho Remoto</p>
        </div>
        <div className="header-right">
          <div className="company-name">CASA DA MOEDA DO BRASIL</div>
          {username && (
            <div className="user-info">
              <span>Usuário: {username}</span>
              <button className="logout-button" onClick={handleLogout}>
                Sair
              </button>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}