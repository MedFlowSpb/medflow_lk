import '../css/OfficesManagment.css';
import Button from "./Button";
import List from "./List";
import { useNavigate } from 'react-router-dom';
import { request } from "./helper";
import { useState, useEffect } from "react";
import Error from "./Error";

export default function OfficesManagment() {
  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const [allOffices, setAllOffices] = useState([]);
  const [filteredOffices, setFilteredOffices] = useState([]);
  const [officeNumberFilter, setOfficeNumberFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  function fetchOffices() {
    request("GET", "/office/list", sessionStorage.getItem("userToken"))
      .then((data) => {
        setAllOffices(data.body);
        setFilteredOffices(data.body);
      });
  };

  useEffect(() => {
    fetchOffices();
  }, []);

  function applyFilters() {
    let result = [...allOffices];

    if (officeNumberFilter) {
      const search = officeNumberFilter.toLowerCase();
      result = result.filter(office =>
        office.number.toLowerCase().includes(search)
      );
    }

    setFilteredOffices(result);
  };

  useEffect(() => {
    applyFilters();
  }, [officeNumberFilter, allOffices]);

  function handleOfficeNumberFilterChange(e) {
    setOfficeNumberFilter(e.target.value);
  };

  function resetFilters() {
    setOfficeNumberFilter("");
  }

  function handleAddOfficeClick() {
    setShowForm(true);
    document.body.style.overflow = 'hidden';
  };

  function handleCloseForm() {
    setShowForm(false);
    document.body.style.overflow = 'auto';
  };

  async function createOffice() {
    const officeNumber = document.getElementsByClassName("officeNumberInput")[0].value;

    let officeData = {
      "number": officeNumber.trim()
    };

    let token = sessionStorage.getItem("userToken");
    let response = await request("POST", "/office", token, officeData);

    if (response.status === 200) {
      document.getElementsByClassName("officeNumberInput")[0].value = '';
      handleCloseForm();
      resetFilters();
      fetchOffices();
      setError("");
    } else {
      setErrorKey(prev => prev + 1);
      setError(response.body.error);
    }
  }

  function transformOfficesList(sourceData) {
    let result = sourceData.map((office) =>
    ({
      value: `${office.number}`
    })
    );
    return result;
  }

  function handleOfficeClick() {
    
  }

  return (
    <>
      <Error key={errorKey} message={error} />
      <Button type="backToAdminPanel" caption={"← Назад"} handler={() => navigate("/admin-panel")} />
      <main id="main">
        {filteredOffices.length > 0 ? (
          <List data={transformOfficesList(filteredOffices)} onClickItemHandler={handleOfficeClick} />
        ) : (
          <div className="noResults">
            <p>Нет кабинетов, соответствующих поиску</p>
          </div>
        )}
        {showForm && (
          <>
            <div className="overlay active" onClick={handleCloseForm}></div>
            <div className="createOfficeForm active">
              <div className="close">
                <Button type="closeBtn" handler={handleCloseForm}>&#10007;</Button>
              </div>
              <input className="officeNumberInput" placeholder="Номер кабинета" />
              <Button type="create" caption="Создать" handler={createOffice} />
            </div>
          </>
        )}
        <div className="managment">
          <div className="filters">
            <div className="searchByOfficeNumber">
              <p>Поиск кабинета по номеру</p>
              <input className="officeNumber" placeholder="Номер кабинета" value={officeNumberFilter} onChange={handleOfficeNumberFilterChange} />
            </div>
            <div className="result">
              <Button type="resetFilters" caption="Сбросить фильтр" handler={resetFilters} />
              <small>
                Найдено: {filteredOffices.length} из {allOffices.length}
              </small>
            </div>
          </div>
          <div className="addOffice">
            <Button type="add" caption="Добавить кабинет" handler={handleAddOfficeClick} />
          </div>
        </div>
      </main>
    </>
  )
}