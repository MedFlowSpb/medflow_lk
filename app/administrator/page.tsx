'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from "./Administrator.module.css";
import Button from "../_components/Button";
import Greeting from "../_components/Greeting";

interface UserData {
  name: string;
  patronymic?: string;
}

export default function Administrator() {
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const storedData = sessionStorage.getItem("userData");
    if (storedData) {
      try {
        setUserData(JSON.parse(storedData));
      } catch (e) {
        console.error("Ошибка парсинга userData:", e);
      }
    }
  }, []);

  function exit() {
    sessionStorage.clear();
    router.push("/");
  }

  return (
    <main>
      <div className={styles.buttons}>
        <Button 
          type="back"
          caption="← Назад" 
          handler={() => router.push("/select-role")} 
        />
        <Button 
          type="exit" 
          caption="Выйти" 
          handler={exit} 
        />
      </div>
      
      {userData && (
        <Greeting
          userName={userData.name}
          patronymic={userData.patronymic}
        />
      )}
      
      <div className={styles.panel}>
        <Button 
          caption="Управление сотрудниками" 
          type='half-blue-button'
          handler={() => router.push("/employees-management")} 
        />
        <Button 
          caption="Управление кабинетами" 
          type='half-blue-button'
          handler={() => router.push("/offices-management")} 
        />
        <Button 
          caption="Управление сменами" 
          type='half-blue-button'
          handler={() => router.push("/shifts-management")} 
        />
        <Button 
          caption="Статистика" 
          type='half-blue-button'
          handler={() => router.push("/statistics-panel")} 
        />
      </div>
    </main>
  );
}