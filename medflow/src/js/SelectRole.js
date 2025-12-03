import { useNavigate } from 'react-router-dom';
import Button from "./Button";
import "../css/SelectRole.css";
import "../css/buttons.css";

export default function SelectRole() {
  const navigate = useNavigate();

  function getRoles() {
    const storedData = sessionStorage.getItem('userData');

    if (storedData) return JSON.parse(storedData).roles;
    return [];
  };

  const routesMapping = new Map([["Администратор", "/admin-panel"], ["Врач", "/doctor-panel"], ["Регистратор", "/dispencer-panel"]]);

  return (
    <main>
      <div className="select-role">
        <h1>Выберите роль:</h1>
        <div className="roles">
          {getRoles().map((role, index) => (
            <Button key={index} type="blue-button" handler={() => navigate(routesMapping.get(role))}>{role}</Button>
          ))}
        </div>
      </div>
    </main>
  );
}