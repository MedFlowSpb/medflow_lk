import "../css/Administrator.css";
import Button from "./Button";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

export default function Administrator() {
  const [greeting, setGreeting] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);
  const userData = JSON.parse(sessionStorage.getItem("userData"));
  const navigate = useNavigate();

  useEffect(() => {
    if (userData) {
      setGreeting(`Здравствуйте, ${userData.name} ${userData.patronymic}!`);
    }

    const firstTimer = setTimeout(() => {
      setShowGreeting(true);
    }, 1000);

    const secondTimer = setTimeout(() => {
      setShowGreeting(false);
      setTimeout(() => setGreeting(""), 300);
    }, 5000);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(secondTimer);
    };
  }, []);

  return (
    <main>
      {userData && greeting && (
        <span className={`greeting ${showGreeting ? 'show' : 'hide'}`}>{greeting}</span>
      )}
      <div className="panel">
        <Button caption={"Управление сотрудниками"} type="half-blue-button" handler={() => navigate("/employees-management")} />
        <Button caption={"Управление кабинетами"} type="half-blue-button" handler={() => navigate("/offices-management")} />
        <Button caption={"Управление сменами"} type="half-blue-button" handler={() => navigate("/shifts-management")} />
        <Button caption={"Статистика"} type="half-blue-button" handler={() => navigate("/statistics-panel")} />
      </div>
    </main>
  )
}