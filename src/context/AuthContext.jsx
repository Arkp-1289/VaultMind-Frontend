import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    const storedToken = sessionStorage.getItem("token");
    console.log("user: ",storedUser);
    console.log("token: ",storedToken);
    if (storedUser && storedToken) {
        try {
            // Check if storedUser is a JSON string or just a plain string
            // Given previous confusion, let's handle both or assume consistent JSON
            // But since user code did JSON.stringify, parse is correct.
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
            setIsAuthenticated(true);
        } catch (e) {
            console.error("Failed to parse user from storage", e);
            sessionStorage.removeItem("user");
            sessionStorage.removeItem("token");
        }
    }
    setLoading(false);
  }, []);

  const login = (data) => {
    setIsAuthenticated(true);
    console.log("hello");
    if (data.user && data.token) {
      console.log("user: ",data.user);  
      console.log("token: ",data.token);
        setUser(data.user);
        setToken(data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
        sessionStorage.setItem("token", data.token);
    } 
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setToken(null);
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
  };

  const updateUser = (userData) => {
    setUser(userData);
    sessionStorage.setItem("user", JSON.stringify(userData));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, token, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
