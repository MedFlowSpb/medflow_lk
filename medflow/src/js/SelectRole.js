import React, { useEffect, useState } from 'react';
import Button from "./Button";
import "../css/SelectRole.css";
import "../css/buttons.css";

export default function SelectRole() {
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    const storedData = sessionStorage.getItem('userData');
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setRoles(parsedData.roles || []);
    }
  }, []);

  return (
    <main>
      <div className="select-role">
        <h1>Выберите роль:</h1>
        {roles.length > 1 ? (
          <div className="roles">
            {roles.map((role, index) => (
              <Button key={index} type="blue-button">{role}</Button>
            ))}
          </div>
        ) : (
          <p>Роли не найдены</p>
        )}
      </div>
    </main>
  );
}