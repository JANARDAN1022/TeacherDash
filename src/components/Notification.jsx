import React, { useEffect, useState } from 'react';

export default function Notification({ 
  type = 'info', 
  message, 
  duration = 5000, 
  onClose 
}) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose && onClose();
    }, 300);
  };

  if (!isVisible) return null;

  const typeClasses = {
    success: 'notification-success',
    error: 'notification-error',
    info: 'notification-info',
    warning: 'notification-warning'
  };

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️'
  };

  return (
    <div className={`notification ${typeClasses[type]} ${isExiting ? 'notification-exit' : ''}`}>
      <div className="notification-content">
        <span className="notification-icon">{icons[type]}</span>
        <span className="notification-message">{message}</span>
        <button 
          className="notification-close" 
          onClick={handleClose}
          aria-label="Close notification"
        >
          ×
        </button>
      </div>
      <div className="notification-progress"></div>
    </div>
  );
}
