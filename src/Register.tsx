// src/pages/Register.tsx
import React, { useState } from "react";
import { supabase } from "./supabase";
import { useNavigate } from "react-router-dom";

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [estrato, setEstrato] = useState("");
  const [rol, setRol] = useState("usuario");

  const register = async (e: React.FormEvent) => {
    e.preventDefault();

    const { data: datos } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre,
          estrato,
          rol,
        },
      },
    });

    await supabase.from("usuarios").insert({
      id: datos.user?.id,
      nombre,
      estrato,
      rol,
    });

    alert("Registro exitoso");
    navigate("/");
  };

  return (
    <form onSubmit={register} >
      <h2 className="text-xl mb-4">Registro</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="text"
        placeholder="estrato"
        value={estrato}
        onChange={(e) => setEstrato(e.target.value)}

      />
      <input
        type="text"
        placeholder="rol"
        value={estrato}
        onChange={(e) => setRol(e.target.value)}

      />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Registrarse</button>
    </form>
  );
};

export default Register;
