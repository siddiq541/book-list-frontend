"use client";
import { createContext, useState, useEffect } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      const parsedUser = JSON.parse(savedUser);
      // make sure _id exists
      if (!parsedUser._id && parsedUser.id) parsedUser._id = parsedUser.id;

      setUser(parsedUser);
      setToken(savedToken);
      api.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
    }

    setLoading(false);
  }, []);

  const saveUser = (userData) => {
    // ensure _id exists
    if (!userData._id && userData.id) userData._id = userData.id;
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const register = async (data) => {
    const res = await api.post("/users/register", data);
    const { user, token } = res.data;

    saveUser(user);
    setToken(token);
    localStorage.setItem("token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    return res.data;
  };

  const login = async (data) => {
    const res = await api.post("/users/login", data);
    const { user, token } = res.data;

    saveUser(user);
    setToken(token);
    localStorage.setItem("token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    return res.data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
    toast.success("Logged out successfully!");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        setUser: saveUser,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
