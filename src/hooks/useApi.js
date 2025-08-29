import { useState, useCallback, useMemo, useRef } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// Avoid referencing `process` directly in the renderer (Electron with nodeIntegration disabled).
// Prefer Vite env: import.meta.env.VITE_API_URL, then fall back to process.env if present, then default.
const API_BASE =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_URL) ||
  (typeof process !== "undefined" &&
    process.env &&
    process.env.REACT_APP_API_URL) ||
  "http://localhost:3001";

export default function useApi() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const requestInProgressRef = useRef(false);

  const request = useMemo(() => {
    return async (method, path, data) => {
      // Prevent multiple simultaneous requests to the same endpoint
      if (requestInProgressRef.current) {
        console.log(`🔄 Request to ${path} already in progress, skipping...`);
        return;
      }

      console.log(`🚀 Making ${method.toUpperCase()} request to ${path}`);
      requestInProgressRef.current = true;
      setLoading(true);
      setError(null);

      try {
        const res = await axios({
          method,
          url: API_BASE + path,
          data,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        console.log(
          `✅ ${method.toUpperCase()} request to ${path} completed successfully`
        );
        setLoading(false);
        requestInProgressRef.current = false;
        return res.data;
      } catch (err) {
        console.log(
          `❌ ${method.toUpperCase()} request to ${path} failed:`,
          err.message
        );
        setLoading(false);
        requestInProgressRef.current = false;

        // Handle authentication errors properly
        if (err.response?.status === 401) {
          const errorData = err.response.data || {};

          // Clear token and redirect to login for auth-related 401s
          logout();
          // Also set error object so components that inspect `error` get details
          const message =
            errorData.message ||
            errorData.error ||
            "Your session has expired. Please login again.";
          setError({
            message,
            type: "auth",
            code: errorData.code || "INVALID_TOKEN",
          });

          // Navigate to login (replace history so back doesn't return to protected page)
          try {
            navigate("/login", { replace: true });
          } catch (e) {
            // ignore if navigate isn't available
          }
        } else if (err.response?.status === 403) {
          setError({
            message:
              "Access denied. You don't have permission for this action.",
            type: "permission",
            code: "FORBIDDEN",
          });
        } else if (err.response?.status >= 500) {
          setError({
            message: "Server error. Please try again later.",
            type: "server",
            code: "SERVER_ERROR",
          });
        } else {
          // Handle other errors with user-friendly messages
          const errorMessage =
            err.response?.data?.error || err.message || "An error occurred";
          setError({
            message: errorMessage,
            type: "general",
            code: err.response?.data?.code || "UNKNOWN_ERROR",
          });
        }

        throw err;
      }
    };
  }, [token, logout, navigate]);

  // Reset the request flag (useful for manual refresh)
  const resetRequestFlag = useCallback(() => {
    requestInProgressRef.current = false;
  }, []);

  // Clear error manually
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return { loading, error, request, resetRequestFlag, clearError };
}
