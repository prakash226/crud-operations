"use client";

import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("sessionToken");
    const expiry = localStorage.getItem("sessionExpiry");
    const userId = localStorage.getItem("userId");

    if (!token || !expiry || !userId) {
      setLoading(false);
      return;
    }

    //check the expiry
    if (new Date(expiry) < new Date()) {
      localStorage.clear();
      setLoading(false);
      return;
    }

    setUser({
      token,
      userId,
    });

    setLoading(false);
  }, []);

  function logout() {
    localStorage.clear();
    setUser(null);
    window.location.href = "/login";
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
