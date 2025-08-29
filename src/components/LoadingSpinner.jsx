import React from "react";

export default function LoadingSpinner({
  size = "medium",
  text = "Loading...",
  variant = "pulse",
}) {
  const sizeClasses = {
    small: "w-6 h-6",
    medium: "w-8 h-8",
    large: "w-12 h-12",
    xlarge: "w-16 h-16",
  };

  const getSpinnerContent = () => {
    switch (variant) {
      case "dots":
        return (
          <div className="loading-dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        );
      case "ripple":
        return (
          <div className="loading-ripple">
            <div className="ripple-circle"></div>
            <div className="ripple-circle"></div>
          </div>
        );
      case "spinner":
        return (
          <div className="loading-spinner">
            <div className="spinner-ring"></div>
          </div>
        );
      case "bars":
        return (
          <div className="loading-bars">
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        );
      default:
        return (
          <div className="loading-pulse">
            <div className="pulse-circle"></div>
          </div>
        );
    }
  };

  return (
    <div className="loading-container">
      <div className={`loading-spinner-wrapper ${sizeClasses[size]}`}>
        {getSpinnerContent()}
      </div>
      {text && <div className="loading-text">{text}</div>}
    </div>
  );
}
