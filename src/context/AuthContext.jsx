import { createContext, useContext, useState, useEffect } from "react";
import PropTypes from "prop-types";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    const storedToken = sessionStorage.getItem("token");
    if (storedUser && storedToken) {
        try {
            // Check if storedUser is a JSON string or just a plain string
            // Given previous confusion, let's handle both or assume consistent JSON
            // But since user code did JSON.stringify, parse is correct.
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
            setIsAuthenticated(true);
        } catch (e) {
            sessionStorage.removeItem("user");
            sessionStorage.removeItem("token");
        }
    }
    setLoading(false);
  }, []);

  const login = (data) => {
    setIsAuthenticated(true);
    if (data.user && data.token) {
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

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => useContext(AuthContext);
