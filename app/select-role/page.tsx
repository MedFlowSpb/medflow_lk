'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from "../_components/Button";
import styles from "./SelectRole.module.css";

const routesMapping = new Map<string, string>([
  ["Администратор", "/administrator"], 
  ["Врач", "/doctor"], 
  ["Регистратор", "/dispencer"]
]);

export default function SelectRole() {
  const router = useRouter();
  const [roles, setRoles] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedData = sessionStorage.getItem('userData');
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        if (parsed && Array.isArray(parsed.roles)) {
          setRoles(parsed.roles);
        }
      } catch (e) {
        console.error("Ошибка парсинга userData:", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded && roles.length === 1) {
      const route = routesMapping.get(roles[0]);
      if (route) {
        router.push(route);
      }
    }
  }, [roles, isLoaded, router]);

  if (!isLoaded) return null;

  return (
    <main>
      <div className={styles['select-role']}>
        <h1 className={styles.title}>Выберите роль:</h1>
        <div className={styles.roles}>
          {roles.map((role, index) => {
            const targetRoute = routesMapping.get(role) || "/";
            return (
              <Button 
                key={index} 
                type="blue-button" 
                handler={() => router.push(targetRoute)}
              >
                {role}
              </Button>
            );
          })}
        </div>
      </div>
    </main>
  );
}