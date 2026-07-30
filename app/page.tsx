'use client';

import { useState, useEffect, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "./_components/Button";
import Error from "./_components/Error";
import { request } from "./_utils/helper";
import "./_styles/Login.css";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);

  useEffect(() => {
    const token = sessionStorage.getItem("userToken");
    if (token) {
      router.push("/select-role");
    }
  }, [router]);

  async function logIn() {
    if (!username || !password) {
      setErrorKey(prev => prev + 1);
      setError("Заполните все поля");
      return;
    }

    const user = { username, password };

    try {
      const response = await request("POST", "/auth/login", "", user);

      if (response.status === 200) {
        sessionStorage.setItem("userToken", response.body.accessToken);
        sessionStorage.setItem("refreshToken", response.body.refreshToken);
        sessionStorage.setItem("userData", JSON.stringify(response.body.employee));
        setError("");
        router.push("/select-role");
      } else {
        setErrorKey(prev => prev + 1);
        setError(response.body.error || "Ошибка авторизации");
      }
    } catch (e) {
      setErrorKey(prev => prev + 1);
      setError("Ошибка соединения с сервером");
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Enter') {
      logIn();
    }
  }

  return (
    <>
      {error && <Error key={errorKey} message={error} />}
      <main>
        <div className="form" onKeyDown={handleKeyDown}>
          <input 
            className="username" 
            placeholder="Имя пользователя" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type={isPasswordVisible ? "text" : "password"} 
            className="password" 
            placeholder="Пароль" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button 
            type={`toggle ${isPasswordVisible ? 'visible' : 'hidden'}`} 
            handler={() => setIsPasswordVisible(!isPasswordVisible)} 
          />
          <Button 
            type="login" 
            caption="Войти" 
            handler={logIn} 
          />
        </div>
      </main>
    </>
  );
}