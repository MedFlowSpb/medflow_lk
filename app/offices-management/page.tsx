'use client';

import { useState, useEffect, ChangeEvent } from "react";
import { useRouter } from 'next/navigation';
import { request } from "../_utils/helper";
import styles from "./OfficesManagment.module.css";
import Button from "../_components/Button";
import List from "../_components/List";
import Error from "../_components/Error";

interface Office {
  id: string | number;
  number: string;
}

export default function OfficesManagement() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);

  const [allOffices, setAllOffices] = useState<Office[]>([]);
  const [filteredOffices, setFilteredOffices] = useState<Office[]>([]);

  const [officeNumberFilter, setOfficeNumberFilter] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [newOfficeNumber, setNewOfficeNumber] = useState("");

  async function fetchOffices() {
    const token = sessionStorage.getItem("userToken");
    if (token) {
      const data = await request("GET", "/office/list", token);
      if (data && data.body) {
        setAllOffices(data.body);
        setFilteredOffices(data.body);
      }
    }
  }

  useEffect(() => {
    fetchOffices();
  }, []);

  useEffect(() => {
    let result = [...allOffices];

    if (officeNumberFilter) {
      const search = officeNumberFilter.toLowerCase();
      result = result.filter(office =>
        office.number?.toLowerCase().includes(search)
      );
    }

    setFilteredOffices(result);
  }, [officeNumberFilter, allOffices]);

  function handleOfficeNumberFilterChange(e: ChangeEvent<HTMLInputElement>) {
    setOfficeNumberFilter(e.target.value);
  }

  function resetFilters() {
    setOfficeNumberFilter("");
  }

  function handleAddOfficeClick() {
    setShowForm(true);
    setNewOfficeNumber("");
    document.body.style.overflow = 'hidden';
  }

  function handleCloseForm() {
    setShowForm(false);
    document.body.style.overflow = 'auto';
  }

  async function createOffice() {
    if (!newOfficeNumber.trim()) {
      setErrorKey(prev => prev + 1);
      setError("Номер кабинета не может быть пустым");
      return;
    }

    const officeData = {
      number: newOfficeNumber.trim()
    };

    const token = sessionStorage.getItem("userToken");
    const response = await request("POST", "/office", token, officeData);

    if (response && response.status === 200) {
      setNewOfficeNumber("");
      handleCloseForm();
      resetFilters();
      fetchOffices();
      setError("");
    } else {
      setErrorKey(prev => prev + 1);
      setError(response?.body?.error || "Ошибка при создании кабинета");
    }
  }

  function transformOfficesList(sourceData: Office[]) {
    return sourceData.map((office) => ({
      value: `${office.number}`
    }));
  }

  function handleOfficeClick() {
    // В будущем здесь будет обработчик клика по кабинету
  }

  return (
    <>
      {error && <Error key={errorKey} message={error} />}
      <Button type="back" caption="← Назад" handler={() => router.push("/administrator")} />

      <main className={styles.main}>
        {filteredOffices.length > 0 ? (
          <List data={transformOfficesList(filteredOffices)} onClickItemHandler={handleOfficeClick} />
        ) : (
          <div className="noResults">
            <p>Нет кабинетов, соответствующих поиску</p>
          </div>
        )}

        {showForm && (
          <>
            <div className={`overlay active`} onClick={handleCloseForm}></div>
            <div className={`${styles.createOfficeForm} ${styles.active}`}>
              <div className={styles.close}>
                <Button type="closeBtn" handler={handleCloseForm}>✗</Button>
              </div>
              <input
                className={styles.officeNumberInput}
                placeholder="Номер кабинета"
                value={newOfficeNumber}
                onChange={(e) => setNewOfficeNumber(e.target.value)}
              />
              <Button type="create" caption="Создать" handler={createOffice} />
            </div>
          </>
        )}

        <div className="managment">
          <div className="filters">
            <div className={styles.searchByOfficeNumber}>
              <p>Поиск кабинета по номеру</p>
              <input
                className={styles.officeNumber}
                placeholder="Номер кабинета"
                value={officeNumberFilter}
                onChange={handleOfficeNumberFilterChange}
              />
            </div>
            <div className="result">
              <Button type="resetFilters" caption="Сбросить фильтр" handler={resetFilters} />
              <small>
                Найдено: {filteredOffices.length} из {allOffices.length}
              </small>
            </div>
          </div>
          <div className={styles.addOffice}>
            <Button type="add" caption="Добавить кабинет" handler={handleAddOfficeClick} />
          </div>
        </div>
      </main>
    </>
  );
}