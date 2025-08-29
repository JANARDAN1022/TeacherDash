import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("td_token"));
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Validate token on mount and token changes
  useEffect(() => {
    const validateToken = async () => {
      const storedToken = localStorage.getItem("td_token");

      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        // Set token temporarily for validation
        setToken(storedToken);

        // Validate token by making a test request
        const base = getApiBase();
        const response = await axios.get(base + "/students", {
          headers: { Authorization: `Bearer ${storedToken}` },
        });

        // Token is valid, set user info
        setUser({ username: "teacher", role: "teacher" });
        setIsLoading(false);
      } catch (error) {
        // Token is invalid, clear it
        console.log("Token validation failed, clearing invalid token");
        localStorage.removeItem("td_token");
        setToken(null);
        setUser(null);
        setIsLoading(false);
      }
    };

    validateToken();
  }, []);

  // Update localStorage when token changes
  useEffect(() => {
    if (token) {
      localStorage.setItem("td_token", token);
    } else {
      localStorage.removeItem("td_token");
    }
  }, [token]);

  const getApiBase = () => {
    return (
      (typeof import.meta !== "undefined" &&
        import.meta.env &&
        import.meta.env.VITE_API_URL) ||
      (typeof process !== "undefined" &&
        process.env &&
        process.env.REACT_APP_API_URL) ||
      "http://localhost:3001"
    );
  };

  const login = async (username, password) => {
    try {
      setIsLoading(true);
      const base = getApiBase();
      const res = await axios.post(base + "/auth/login", {
        username,
        password,
      });

      const { token: newToken, user: userData } = res.data;
      setToken(newToken);
      setUser(userData);

      return res.data;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("td_token");
  };

  const isAuthenticated = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        isLoading,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
