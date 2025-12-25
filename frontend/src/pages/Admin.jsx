import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, clearAuth } from "../services/api";

const statuses = ["Новая", "Идет обучение", "Обучение завершено"];

function badgeClass(status) {
  if (status === "Новая") return "badge new";
  if (status === "Идет обучение") return "badge progress";
  if (status === "Обучение завершено") return "badge done";
  return "badge";
}

export default function Admin() {
  const nav = useNavigate();
  const [items, setItems] = useState([]);
  const [errMsg, setErrMsg] = useState("");

  const load = async () => {
    setErrMsg("");
    try {
      const data = await api.adminApplications();
      setItems(data);
    } catch (err) {
      setErrMsg(err?.response?.data?.error || "Ошибка загрузки");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const logout = () => {
    clearAuth();
    nav("/login");
  };

  const changeStatus = async (id, status) => {
    try {
      await api.adminSetStatus(id, status);
      load();
    } catch (err) {
      alert(err?.response?.data?.error || "Ошибка обновления статуса");
    }
  };

  return (
    <div className="pageGrid">
      <section className="card">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Администрирование</p>
            <h2>Управление заявками</h2>
            <p className="muted">Таблица без лишних украшений. Сменить статус — один клик.</p>
          </div>
          <button className="btn ghost" onClick={logout}>Выйти</button>
        </div>

        {errMsg && <div className="err">{errMsg}</div>}

        <div className="tableWrap">
          <table className="simpleTable">
            <thead>
              <tr>
                <th>Статус</th>
                <th>Пользователь</th>
                <th>ФИО</th>
                <th>Курс</th>
                <th>Оплата</th>
                <th>Действие</th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id}>
                  <td><span className={badgeClass(a.status)}>{a.status}</span></td>
                  <td>{a.login}</td>
                  <td>{a.full_name}</td>
                  <td>{a.course_name}</td>
                  <td>{a.payment === "cash" ? "Наличными" : "Перевод"}</td>
                  <td>
                    <select value={a.status} onChange={(e) => changeStatus(a.id, e.target.value)}>
                      {statuses.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan="6" className="muted">Заявок пока нет.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
