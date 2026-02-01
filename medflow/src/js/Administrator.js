import "../css/Administrator.css";
import Button from "./Button";
import { useNavigate } from 'react-router-dom';
import Greeting from "./Greeting";

export default function Administrator() {
  const userData = JSON.parse(sessionStorage.getItem("userData"));
  const navigate = useNavigate();

  function exit() {
    sessionStorage.clear();
    navigate("/");
  }

  return (
    <>
      <main>
        <div className="buttons">
          <Button type="backToSelectRole" caption="← Назад" handler={() => navigate("/select-role")} />
          <Button type="exit" caption="Выйти" handler={exit} />
        </div>
        {userData && (
          <Greeting
            userName={userData.name}
            patronymic={userData.patronymic}
          />
        )}
        <div className="panel">
          <Button caption={"Управление сотрудниками"} type="half-blue-button" handler={() => navigate("/employees-management")} />
          <Button caption={"Управление кабинетами"} type="half-blue-button" handler={() => navigate("/offices-management")} />
          <Button caption={"Управление сменами"} type="half-blue-button" handler={() => navigate("/shifts-management")} />
          <Button caption={"Статистика"} type="half-blue-button" handler={() => navigate("/statistics-panel")} />
        </div>
      </main>
    </>
  )
}