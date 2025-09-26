// src/pages/Login.tsx
import React, { useState } from "react";
import { supabase } from "./supabase";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const logeo = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      alert("Correo o contraseña incorrectos");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <form onSubmit={logeo}>
      <h2>Iniciar sesión</h2>
      <input
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" style={{ padding: "0.5rem 1rem" }}>
        Ingresar
      </button>
    </form>
  );
};

export default Login;
