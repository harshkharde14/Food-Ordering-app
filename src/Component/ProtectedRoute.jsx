import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // LocalStorage se token lena
  const authToken = localStorage.getItem("authToken");

  // Token ko parse karna
  const parsedToken = authToken ? JSON.parse(authToken) : null;

  // Navigation hook
  const navigate = useNavigate();

  // Agar token nahi hai to login page par redirect
  useEffect(() => {
    if (!parsedToken) {
      navigate("/");
    }
  }, [parsedToken, navigate]);

  // Token hai to protected component render karo
  if (parsedToken) {
    return children;
  }

  // Redirect hone tak kuch render mat karo
  return null;
};

export default ProtectedRoute;
