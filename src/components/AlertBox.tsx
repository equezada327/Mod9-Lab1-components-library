// import React from 'react';
// types/index.ts
export type AlertType = 'success' | 'error' | 'warning' | 'info';
 
export interface AlertBoxProps {
  type: AlertType;
  message: string;
  onClose?: () => void;
  children?: React.ReactNode;
};

function AlertBox({ type, message, onClose, children }: AlertBoxProps) {
  const bgColor = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className={`${bgColor[type]} p-4 rounded relative`}>
      <p>{message}</p>
      {children}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl font-bold"
          aria-label="Close alert"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default AlertBox;