import React from "react";
import LoadingSpinner from "./LoadingSpinner";

const AuthLoading = () => {
  return (
    <div className="auth-loading-container">
      <div className="auth-loading-content">
        <div className="auth-loading-logo">
          <h1 className="auth-loading-title">TeacherDash</h1>
          <p className="auth-loading-subtitle">Loading your dashboard...</p>
        </div>
        
        <div className="auth-loading-spinner">
          <LoadingSpinner 
            size="xlarge" 
            text="Authenticating..." 
            variant="ripple" 
          />
        </div>
        
        <div className="auth-loading-footer">
          <div className="auth-loading-dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLoading;
