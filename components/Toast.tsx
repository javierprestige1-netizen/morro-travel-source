import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
  type?: 'success' | 'error';
}

const Toast: React.FC<ToastProps> = ({ message, show, onClose, type = 'success' }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // Disappears after 3 seconds

      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  const bgColor = type === 'success' ? 'bg-[#119297]' : 'bg-[#D9534F]';

  return (
    <div
      className={`fixed bottom-20 left-1/2 -translate-x-1/2 max-w-sm w-11/12 mx-auto p-3 rounded-lg text-white shadow-lg transition-all duration-300 ease-in-out z-50 ${bgColor} ${
        show ? 'transform translate-y-0 opacity-100' : 'transform translate-y-10 opacity-0'
      }`}
      style={{ pointerEvents: show ? 'auto' : 'none' }}
      role="alert"
      aria-live="assertive"
    >
      <p className="text-center font-semibold text-sm">{message}</p>
    </div>
  );
};

export default Toast;
