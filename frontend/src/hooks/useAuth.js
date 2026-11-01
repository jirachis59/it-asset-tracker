
import { useState } from "react";
import { apiRequest } from "../api/api";

function useAuth() {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("currentUser");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [loginLoading, setLoginLoading] = useState(false);
  const [error, setError] = useState("");

  async function login(credentials) {
    setLoginLoading(true);
    setError("");

    try {
      const response = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });

      const loggedInUser = {
        username: response.username || credentials.username,
        role: response.role || "STAFF",
      };

      // Store user details only. The JWT stays in the HttpOnly cookie.
      sessionStorage.setItem(
        "currentUser",
        JSON.stringify(loggedInUser)
      );

      setUser(loggedInUser);

      return true;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed. Please try again."
      );

      return false;
    } finally {
      setLoginLoading(false);
    }
  }

  async function logout() {
    setError("");

    try {
      await apiRequest("/api/auth/logout", {
        method: "POST",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to contact the server during logout."
      );
    } finally {
      sessionStorage.removeItem("currentUser");
      setUser(null);
    }
  }

  return {
    // No JWT is exposed to JavaScript.
    token: null,
    user,
    isAdmin: user?.role === "ADMIN",
    isAuthenticated: Boolean(user),
    loginLoading,
    error,
    setError,
    login,
    logout,
  };
}

export default useAuth;
