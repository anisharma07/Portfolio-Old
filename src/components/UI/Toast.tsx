import React, { useState, useEffect } from "react";

interface ToastProps {
  title: string;
  duration: number;
}

const Toast: React.FC<ToastProps> = ({ title, duration }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => {
      clearTimeout(timer);
    };
  }, [duration]);

  return (
    <div
      className={`fixed top-0 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-md ${
        visible ? "opacity-100" : "opacity-0"
      } transition-opacity duration-300`}
    >
      {title}
    </div>
  );
};

export default Toast;
