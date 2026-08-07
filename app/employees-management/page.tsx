'use client';

import { useState, useEffect, ChangeEvent } from "react";
import { useRouter } from 'next/navigation';
import { request } from "../_utils/helper";
import styles from "./EmployeesManagment.module.css";
import Button from '../_components/Button';
import List from '../_components/List';
import Error from '../_components/Error';
import { ListItemData } from '../_components/ListItem';
import ConfirmationModal from '../_components/ConfirmationModal';

interface Role {
  id: string | number;
  name: string;
}

interface Employee {
  id: string | number;
  firstName: string;
  lastName: string;
  patronymic: string;
  roles: string[];
}

export default function EmployeesManagement() {
  const router = useRouter();
  const [allEmployees, setAllEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [rolesList, setRolesList] = useState<Role[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [lastNameFilter, setLastNameFilter] = useState("");
  const [selectedRolesForFilter, setSelectedRolesForFilter] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const [formValues, setFormValues] = useState({
    username: "",
    password: "",
    name: "",
    lastName: "",
    patronymic: ""
  });
  const [selectedRolesForCreation, setSelectedRolesForCreation] = useState<string[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<string | number | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);
  const [selectedRolesForEdit, setSelectedRolesForEdit] = useState<string[]>([]);


  async function fetchRoles() {
    const token = sessionStorage.getItem("userToken");
    if (token) {
      const response = await request("GET", "/auth/role/list", token);
      if (response && response.body) {
        setRolesList(response.body);
      }
    }
  }

  async function fetchEmployees() {
    const token = sessionStorage.getItem("userToken");
    if (token) {
      const data = await request("GET", "/employee/list", token);
      if (data && data.body) {
        setAllEmployees(data.body);
        setFilteredEmployees(data.body);
      }
    }
  }

  useEffect(() => {
    fetchEmployees();
    fetchRoles();
  }, []);

  useEffect(() => {
    let result = [...allEmployees];

    if (lastNameFilter) {
      const search = lastNameFilter.toLowerCase();
      result = result.filter(employee =>
        employee.lastName?.toLowerCase().includes(search)
      );
    }

    if (selectedRolesForFilter.length > 0) {
      result = result.filter(employee =>
        selectedRolesForFilter.every(role =>
          employee.roles?.includes(role)
        )
      );
    }
    setFilteredEmployees(result);
  }, [lastNameFilter, selectedRolesForFilter, allEmployees]);

  function handleAddEmployeeClick() {
    setShowForm(true);
    setSelectedRolesForCreation([]);
    setFormValues({ username: "", password: "", name: "", lastName: "", patronymic: "" });
    document.body.style.overflow = 'hidden';
  }

  function handleCloseForm() {
    setShowForm(false);
    setSelectedRolesForCreation([]);
    document.body.style.overflow = 'auto';
  }

  function handleCloseInfo() {
    setShowInfo(false);
    document.body.style.overflow = 'auto';
  }

  function handleRoleSelection(roleName: string, isChecked: boolean) {
    if (isChecked) {
      setSelectedRolesForCreation(prev => [...prev, roleName]);
    } else {
      setSelectedRolesForCreation(prev => prev.filter(r => r !== roleName));
    }
  }

  function handleFilterRoleSelection(roleName: string, isChecked: boolean) {
    if (isChecked) {
      setSelectedRolesForFilter(prev => [...prev, roleName]);
    } else {
      setSelectedRolesForFilter(prev => prev.filter(r => r !== roleName));
    }
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  }

  async function createUser() {
    const user = {
      username: formValues.username,
      password: formValues.password,
      roles: selectedRolesForCreation,
      name: formValues.name,
      lastName: formValues.lastName,
      patronymic: formValues.patronymic
    };

    const token = sessionStorage.getItem("userToken");
    const response = await request("POST", "/auth/register", token, user);

    if (response && response.status === 200) {
      setFormValues({ username: "", password: "", name: "", lastName: "", patronymic: "" });
      setSelectedRolesForCreation([]);
      handleCloseForm();
      resetFilters();
      fetchEmployees();
      setError("");
    } else {
      setErrorKey(prev => prev + 1);
      setError(response?.body?.error || "Ошибка при создании сотрудника");
    }
  }

  async function confirmDeleteEmployee() {
    if (!employeeToDelete) return;

    const token = sessionStorage.getItem("userToken");
    if (token) {
      const response = await request("DELETE", `/employee/${employeeToDelete}`, token);

      if (response && response.status === 200) {
        fetchEmployees();
        setError("");
      } else {
        setErrorKey(prev => prev + 1);
        setError(response?.body?.error || "Ошибка при удалении сотрудника");
      }
    }
    setIsDeleteModalOpen(false);
    setEmployeeToDelete(null);
  }

  function resetFilters() {
    setLastNameFilter("");
    setSelectedRolesForFilter([]);
  }

  function transformEmployeeList(sourceData: Employee[]) {
    return sourceData.map((employee) => ({
      value: `${employee.lastName} ${employee.firstName} ${employee.patronymic}`,
      details: employee.roles?.reduce((prev, curr) => prev === '' ? curr : `${prev} | ${curr}`, '') || ''
    }));
  }

  function handleMenuAction(action: string, item: ListItemData, index: number) {
    const employee = filteredEmployees[index];

    switch (action) {
      case 'edit':
        if (employee) {
          setEmployeeToEdit(employee);
          setSelectedRolesForEdit(employee.roles || []);
          setShowEditForm(true);
          document.body.style.overflow = 'hidden';
        }
        break;
      case 'delete':
        if (employee && employee.id) {
          setEmployeeToDelete(employee.id);
          setIsDeleteModalOpen(true);
        }
        break;
      case 'info':
        setShowInfo(true);
        document.body.style.overflow = 'hidden';
        break;
      default:
        break;
    }
  }

  function handleCloseEditForm() {
    setShowEditForm(false);
    setEmployeeToEdit(null);
    setSelectedRolesForEdit([]);
    document.body.style.overflow = 'auto';
  }

  function handleEditRoleSelection(roleName: string, isChecked: boolean) {
    if (isChecked) {
      setSelectedRolesForEdit(prev => [...prev, roleName]);
    } else {
      setSelectedRolesForEdit(prev => prev.filter(r => r !== roleName));
    }
  }

  async function updateEmployeeRoles() {
    if (!employeeToEdit) return;

    if (selectedRolesForEdit.length === 0) {
      setErrorKey(prev => prev + 1);
      setError("Сотрудник должен иметь хотя бы одну роль");
      return;
    }

    const token = sessionStorage.getItem("userToken");
    if (token) {
      const response = await request(
        "PUT",
        `/employee/${employeeToEdit.id}/roles`,
        token,
        { roles: selectedRolesForEdit }
      );

      if (response && response.status === 200) {
        handleCloseEditForm();
        fetchEmployees();
        setError("");
      } else {
        setErrorKey(prev => prev + 1);
        setError(response?.body?.error || "Ошибка при изменении ролей");
      }
    }
  }

  return (
    <>
      {error && <Error key={errorKey} message={error} />}
      <Button type="back" caption="← Назад" handler={() => router.push("/administrator")} />

      <main className={styles.main}>
        {filteredEmployees.length > 0 ? (
          <List
            data={transformEmployeeList(filteredEmployees)}
            onClickItemHandler={() => { }}
            onMenuAction={handleMenuAction}
          />
        ) : (
          <div className={styles.noResults}>
            <p>Нет сотрудников, соответствующих выбранным фильтрам</p>
          </div>
        )}

        {showForm && (
          <>
            <div className={`overlay active`} onClick={handleCloseForm}></div>
            <div className={`${styles.createUserForm} ${styles.active}`}>
              <div className={styles.close}>
                <Button type="closeBtn" handler={handleCloseForm}>&#10007;</Button>
              </div>
              <input name="lastName" className={styles.lastName} placeholder="Фамилия сотрудника" value={formValues.lastName} onChange={handleInputChange} />
              <input name="name" className={styles.name} placeholder="Имя сотрудника" value={formValues.name} onChange={handleInputChange} />
              <input name="patronymic" className={styles.patronymic} placeholder="Отчество сотрудника" value={formValues.patronymic} onChange={handleInputChange} />
              <input name="username" className={styles.username} placeholder="Имя пользователя" value={formValues.username} onChange={handleInputChange} />
              <input name="password" type="password" className={styles.password} placeholder="Пароль" value={formValues.password} onChange={handleInputChange} />

              <div className={styles.checkboxes}>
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
                  ))}
                </div>
              </div>
              <Button type="create" caption="Создать" handler={createUser} />
            </div>
          </>
        )}

        {showEditForm && employeeToEdit && (
          <>
            <div className="overlay active" onClick={handleCloseEditForm}></div>
            <div className={`${styles.createUserForm} ${styles.active}`}>
              <div className={styles.close}>
                <Button type="closeBtn" handler={handleCloseEditForm}>&#10007;</Button>
              </div>

              <h3>Редактирование ролей</h3>
              <p style={{ margin: '10px 0 20px 0', color: '#555' }}>
                Сотрудник: <strong>{`${employeeToEdit.lastName} ${employeeToEdit.firstName}`}</strong>
              </p>

              <div className={styles.checkboxes}>
                <div>
                  {rolesList.map((role) => (
                    <div key={role.id}>
                      <input
                        type="checkbox"
                        name={role.name}
                        checked={selectedRolesForEdit.includes(role.name)}
                        onChange={(e) => handleEditRoleSelection(role.name, e.target.checked)}
                      />
                      <label style={{ marginLeft: '8px' }}>{role.name}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '20px' }}>
                <Button type="create" caption="Сохранить" handler={updateEmployeeRoles} />
              </div>
            </div>
          </>
        )}

        <div className="managment">
          <div className="filters">
            <div className={styles.searchByLastname}>
              <p>Поиск сотрудника по фамилии</p>
              <input className={styles.lastName} placeholder="Фамилия сотрудника" value={lastNameFilter} onChange={(e) => setLastNameFilter(e.target.value)} />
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
                ))}
              </div>
              <div className="result">
                <Button type="resetFilters" caption="Сбросить фильтры" handler={resetFilters} />
                <small>
                  Найдено: {filteredEmployees.length} из {allEmployees.length}
                </small>
              </div>
            </div>
          </div>
          <div className={styles.addEmployee}>
            <Button type="add" caption="Добавить работника" handler={handleAddEmployeeClick} />
          </div>
        </div>
      </main>
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        title="Подтверждение удаления"
        message="Вы уверены, что хотите удалить этого сотрудника? Его учетная запись и привязанные роли будут полностью стёрты. Данное действие невозможно отменить."
        confirmCaption="Удалить сотрудника"
        cancelCaption="Отменить"
        onConfirm={confirmDeleteEmployee}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setEmployeeToDelete(null);
        }}
      />
    </>
  );
}