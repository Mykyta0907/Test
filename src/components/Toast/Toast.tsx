import { useEffect, useState } from "react";
import { TypeToast } from "@/types/toast";
import "./Toast.css";


export const Toast = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
  closable = false,
}: TypeToast) => {
  const [visible, setVisible] = useState(true);
  const timer = setTimeout(() => {
    handleClose();
  }, duration);

  useEffect(() => {
    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  if (!visible) return null;

  return (
      <div className = {`toast toast-${type}`}>
        <span className = 'toast-message'>{message}</span>
        {closable && ( <button className = 'toast-close' onClick = {() => handleClose()}>✕ </button>
        )}
      </div>
  );
};
