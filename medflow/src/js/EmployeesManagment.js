import { request } from "./helper";
import { useState, useEffect } from "react";
import '../css/EmployeesManagment.css';
import Button from './Button';
import List from './List';
import { useNavigate } from 'react-router-dom';
import Error from './Error';

export default function EmployeesManagment() {
  const [allEmployees, setAllEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [selectedRolesForCreation, setSelectedRolesForCreation] = useState([]);
  const [lastNameFilter, setLastNameFilter] = useState("");
  const [selectedRolesForFilter, setSelectedRolesForFilter] = useState([]);
  const [rolesList, setRolesList] = useState([]);
  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const navigate = useNavigate();

  async function fetchRoles() {
    let token = sessionStorage.getItem("userToken");
    let response = await request("GET", "/auth/role/list", token);

    setRolesList(response.body);
  };

  function fetchEmployees() {
    request("GET", "/employee/list", sessionStorage.getItem("userToken"))
      .then((data) => {
        setAllEmployees(data.body);
        setFilteredEmployees(data.body);
      });
  };

  useEffect(() => {
    fetchEmployees();
    fetchRoles();
  }, []);

  function applyFilters() {
    let result = [...allEmployees];

    if (lastNameFilter) {
      const search = lastNameFilter.toLowerCase();
      result = result.filter(employee =>
        employee.lastName.toLowerCase().includes(search)
      );
    }

    if (selectedRolesForFilter.length > 0) {
      result = result.filter(employee =>
        selectedRolesForFilter.every(role =>
          employee.roles.includes(role)
        )
      );
    }
    setFilteredEmployees(result);
  };

  useEffect(() => {
    applyFilters();
  }, [lastNameFilter, selectedRolesForFilter, allEmployees]);

  function handleAddEmployeeClick() {
    setShowForm(true);
    setSelectedRolesForCreation([]);
    document.body.style.overflow = 'hidden';
  };

  function handleCloseForm() {
    setShowForm(false);
    setSelectedRolesForCreation([]);
    document.body.style.overflow = 'auto';
  };

  function handleRoleSelection(role, isChecked) {
    if (isChecked) {
      setSelectedRolesForCreation(prev => [...prev, role]);
    } else {
      setSelectedRolesForCreation(prev => prev.filter(r => r !== role));
    }
  };

  function handleFilterRoleSelection(role, isChecked) {
    if (isChecked) {
      setSelectedRolesForFilter(prev => [...prev, role]);
    } else {
      setSelectedRolesForFilter(prev => prev.filter(r => r !== role));
    }
  };

  function handleLastNameFilterChange(e) {
    setLastNameFilter(e.target.value);
  };

  async function createUser() {
    const selectedRoles = selectedRolesForCreation;

    let user = {
      "username": document.getElementsByClassName("username")[0].value,
      "password": document.getElementsByClassName("password")[0].value,
      "roles": selectedRoles,
      "name": document.getElementsByClassName("name")[0].value,
      "lastName": document.getElementsByClassName("lastName")[0].value,
      "patronymic": document.getElementsByClassName("patronymic")[0].value
    };

    let token = sessionStorage.getItem("userToken");
    let response = await request("POST", "/auth/register", token, user)

    if (response.status === 200) {
      document.getElementsByClassName("username")[0].value = '';
      document.getElementsByClassName("password")[0].value = '';
      document.getElementsByClassName("name")[0].value = '';
      document.getElementsByClassName("lastName")[0].value = '';
      document.getElementsByClassName("patronymic")[0].value = '';
      document.querySelectorAll('.checkboxes input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
      });

      setSelectedRolesForCreation([]);
      handleCloseForm();
      resetFilters();
      fetchEmployees();
      setError("");
    } else {
      setErrorKey(prev => prev + 1);
      setError(response.body.error);
    }
  }

  function resetFilters() {
    setLastNameFilter("");
    setSelectedRolesForFilter([]);
  }

  function handleEmployeeClick() {
    setShowInfo(true);
    document.body.style.overflow = 'hidden';
  }

  function handleCloseInfo() {
    setShowInfo(false);
    document.body.style.overflow = 'auto';
  }

  function transformEmployeeList(sourceData) {
    let result = sourceData.map((employee) =>
    ({
      value: `${employee.lastName} ${employee.firstName} ${employee.patronymic}`,
      details: employee.roles.reduce((prev, curr) =>
        prev = `${prev} | ${curr}`, '')
    })
    );
    return result;
  }

  return (
    <>
      <Error key={errorKey} message={error} />
      <Button type="backToAdminPanel" caption={"← Назад"} handler={() => navigate("/admin-panel")} />
      <main id="main">
        {filteredEmployees.length > 0 ? (
          <List data={transformEmployeeList(filteredEmployees)} onClickItemHandler={handleEmployeeClick} />
        ) : (
          <div className="noResults">
            <p>Нет сотрудников, соответствующих выбранным фильтрам</p>
          </div>
        )}
        {showForm && (
          <>
            <div className="overlay active" onClick={handleCloseForm}></div>
            <div className="createUserForm active">
              <div className="close">
                <Button type="closeBtn" handler={handleCloseForm}>&#10007;</Button>
              </div>
              <input className="lastName" placeholder="Фамилия сотрудника" />
              <input className="name" placeholder="Имя сотрудника" />
              <input className="patronymic" placeholder="Отчество сотрудника" />
              <input className="username" placeholder="Имя пользователя" />
              <input className="password" placeholder="Пароль" />
              <div className="checkboxes">
                <div>
                  {rolesList.map((role) => (
                    <div key={role.id}>
                      <input
                        type="checkbox"
                        name={role.name}
                        checked={selectedRolesForCreation.includes(role.name)}
                        onChange={(e) => handleRoleSelection(role.name, e.target.checked)}
                      />
                      <label>{role.name}</label>
                    </div>
                  ))
                  }
                </div>
              </div>
              <Button type="create" caption="Создать" handler={createUser} />
            </div>
          </>
        )}
        {showInfo && (
          <>
            <div className="overlay active" onClick={handleCloseInfo}></div>
            <div className="userInfo active">
              <div className="close">
                <Button type="closeBtn" handler={handleCloseInfo}>&#10007;</Button>
              </div>
            </div>
          </>
        )}
        <div className="managment">
          <div className="filters">
            <div className="searchByLastname">
              <p>Поиск сотрудника по фамилии</p>
              <input className="lastName" placeholder="Фамилия сотрудника" value={lastNameFilter} onChange={handleLastNameFilterChange} />
            </div>
            <div className="searchByRole">
              <p>Сортировка списка по роли</p>
              <div>
                {rolesList.map((role) => (
                  <div key={role.id}>
                    <input
                      type="checkbox"
                      name={role.name}
                      checked={selectedRolesForFilter.includes(role.name)}
                      onChange={(e) => handleFilterRoleSelection(role.name, e.target.checked)}
                    />
                    <label>{role.name}</label>
                  </div>
                ))
                }
              </div>
              <div className="result">
                <Button type="resetFilters" caption="Сбросить фильтры" handler={resetFilters} />
                <small>
                  Найдено: {filteredEmployees.length} из {allEmployees.length}
                </small>
              </div>
            </div>
          </div>
          <div className="addEmployee">
            <Button type="add" caption="Добавить работника" handler={handleAddEmployeeClick} />
          </div>
        </div>
      </main>
    </>
  )
}