import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import Login from "./components/Login";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import Analytics from "./components/Analytics";
import Nav from "./components/Nav";
import BatchAdd from "./components/BatchAdd";
import LoadingSpinner from "./components/LoadingSpinner";
import AuthLoading from "./components/AuthLoading";

function Protected({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading while checking authentication
  if (isLoading) {
    return <AuthLoading />;
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Show protected content if authenticated
  return children;
}

function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading while checking authentication
  if (isLoading) {
    return <AuthLoading />;
  }

  // Redirect to dashboard if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Show public content if not authenticated
  return children;
}

function AppContent() {
  const [pageLoading, setPageLoading] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      setPageLoading(true);
      const timer = setTimeout(() => setPageLoading(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, isLoading]);

  // Show authentication loading
  if (isLoading) {
    return <AuthLoading />;
  }

  // Show page loading animation
  if (pageLoading) {
    return (
      <div className="page-loading">
        <div className="loading-container">
          <LoadingSpinner size="xlarge" text="Loading..." variant="ripple" />
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/"
        element={
          <Protected>
            <Nav />
            <StudentList />
          </Protected>
        }
      />
      <Route
        path="/students/new"
        element={
          <Protected>
            <Nav />
            <StudentForm />
          </Protected>
        }
      />
      <Route
        path="/students/batch"
        element={
          <Protected>
            <Nav />
            <BatchAdd />
          </Protected>
        }
      />
      <Route
        path="/students/:id/edit"
        element={
          <Protected>
            <Nav />
            <StudentForm />
          </Protected>
        }
      />
      <Route
        path="/analytics"
        element={
          <Protected>
            <Nav />
            <Analytics />
          </Protected>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
