import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "./supabase";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      const authUser = data?.user;

      if (authUser) {
        const { data: perfil } = await supabase
          .from("usuarios")
          .select("*")
          .eq("id", authUser.id)
          .single();

        if (perfil) {
          perfil.email = authUser.email; 
          setUser(perfil);
          setIsAuthenticated(true);
        }
      }
    });
  }, []);

 

  return (
    <AuthContext.Provider value={{ user, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);



