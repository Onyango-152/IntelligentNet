// frontend/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from "react";
import { login, register, getCurrentUser } from "../api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("accessToken") || null
  );
  const [refreshToken, setRefreshToken] = useState(
    localStorage.getItem("refreshToken") || null
  );

  // Helper: refresh access token
  const refreshAccessToken = async () => {
    if (!refreshToken) return handleLogout();

    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/token/refresh/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh: refreshToken }),
      });

      if (!res.ok) throw new Error("Failed to refresh token");

      const data = await res.json();

      // Save new access token
      setAccessToken(data.access);
      localStorage.setItem("accessToken", data.access);

      return data.access;
    } catch (err) {
      console.error("Refresh failed:", err);
      handleLogout();
    }
  };

  // Restore session on reload
  useEffect(() => {
    if (accessToken) {
      getCurrentUser(accessToken)
        .then(setUser)
        .catch(async () => {
          // Try refreshing token if access expired
          const newAccess = await refreshAccessToken();
          if (newAccess) {
            const currentUser = await getCurrentUser(newAccess);
            setUser(currentUser);
          }
        });
    }
  }, [accessToken]);

  // Auto-refresh every 4 minutes (before access expires)
  useEffect(() => {
    let interval;
    if (refreshToken) {
      interval = setInterval(refreshAccessToken, 4 * 60 * 1000);
    }
    return () => clearInterval(interval);
  }, [refreshToken]);

  const handleLogin = async (username, password) => {
    const data = await login(username, password);
    if (data.access && data.refresh) {
      // Save tokens
      setAccessToken(data.access);
      setRefreshToken(data.refresh);
      localStorage.setItem("accessToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);

      // Fetch user profile
      const currentUser = await getCurrentUser(data.access);
      setUser(currentUser);
    } else {
      throw new Error("Invalid login response");
    }
  };

  const handleRegister = async (userData) => {
    await register(userData);
    // Optional: auto-login after register
  };

  const handleLogout = () => {
    setAccessToken(null);
    setRefreshToken(null);
    setUser(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        refreshToken,
        handleLogin,
        handleRegister,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
