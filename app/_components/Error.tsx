'use client';

import { useState, useEffect } from "react";
import "../_styles/Error.css";

interface ErrorProps {
  message?: string;
}

export default function Error({ message = "" }: ErrorProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (message) {
      const showTimer = setTimeout(() => {
        setIsVisible(true);
      }, 10);

      const hideTimer = setTimeout(() => {
        setIsVisible(false);
      }, 3000);

      return () => {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
      };
    } else {
      setIsVisible(false);
    }
  }, [message]);

  if (!message && !isVisible) return null;

  return (
    <div className={`error ${isVisible ? 'show' : 'hide'}`}>
      {message}
    </div>
  );
}