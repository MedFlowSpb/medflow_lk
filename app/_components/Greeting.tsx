'use client';

import { useEffect, useState } from "react";
import "../_styles/Greeting.css";

interface GreetingProps {
  userName: string;
  patronymic?: string;
  storageKey?: string;
}

export default function Greeting({ 
  userName, 
  patronymic = "", 
  storageKey = "greeting_shown" 
}: GreetingProps) {
  const [greeting, setGreeting] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);
  const [hasShownGreeting, setHasShownGreeting] = useState(false);

  useEffect(() => {
    const greetingShown = sessionStorage.getItem(storageKey);

    if (greetingShown === "true") {
      setHasShownGreeting(true);
      return;
    }

    if (userName) {
      const fullName = patronymic ? `${userName} ${patronymic}` : userName;
      setGreeting(`Здравствуйте, ${fullName}!`);
    }

    const firstTimer = setTimeout(() => {
      setShowGreeting(true);
      sessionStorage.setItem(storageKey, "true");
    }, 500);

    const secondTimer = setTimeout(() => {
      setShowGreeting(false);
      const clearGreetingTimer = setTimeout(() => {
        setGreeting("");
      }, 300);
      
      return () => clearTimeout(clearGreetingTimer);
    }, 3000);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(secondTimer);
    };
  }, [userName, patronymic, storageKey]);

  if (!greeting || hasShownGreeting) return null;

  return (
    <span className={`greeting ${showGreeting ? 'show' : 'hide'}`}>
      {greeting}
    </span>
  );
}