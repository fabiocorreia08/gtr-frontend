import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "123456") {
      localStorage.setItem("loggedUser", username);
      navigate("/home");
    } else {
      alert("Usuário ou senha inválidos");
    }
  };

  return (
    <main className="login-main">
      <div className="login-card">
        <h2>ACESSO</h2>
        <p>Faça login usando seu usuário</p>
        <input
          type="text"
          placeholder="Usuário"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="login-button" onClick={handleLogin}>
          ACESSAR
        </button>
      </div>
      <footer className="footer">
        <p>© 2025 Casa da Moeda – Todos os direitos reservados.</p>
        <span>Versão 0.0.1–DEV</span>
      </footer>
    </main>
  );
}