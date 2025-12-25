import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";

const courses = [
  "Основы алгоритмизации и программирования",
  "Основы веб-дизайна",
  "Основы проектирования баз данных"
];

export default function NewApplication() {
  const nav = useNavigate();

  const [course_name, setCourse] = useState(courses[0]);
  const [start_date, setDate] = useState("");
  const [payment, setPayment] = useState("cash"); // cash | transfer
  const [errMsg, setErrMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");

    try {
      await api.createApplication({ course_name, start_date, payment });
      nav("/applications");
    } catch (err) {
      setErrMsg(err?.response?.data?.error || "Ошибка создания заявки");
    }
  };

  return (
    <div className="pageNarrow">
      <div className="card formCard">
        <p className="eyebrow">Новая заявка</p>
        <h2>Заполнение заявки</h2>
        <p className="muted">Курс, дата старта и оплата. </p>

        <form onSubmit={onSubmit} className="form">
          <label className="field">
            <span>Курс</span>
            <select value={course_name} onChange={(e) => setCourse(e.target.value)}>
              {courses.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Дата начала (ДД.ММ.ГГГГ)</span>
            <input value={start_date} onChange={(e) => setDate(e.target.value)} placeholder="25.12.2025" />
          </label>

          <fieldset className="field">
            <legend className="legend">Способ оплаты</legend>
            <label className="radioRow">
              <input type="radio" name="pay" checked={payment === "cash"} onChange={() => setPayment("cash")} />
              Наличными
            </label>

            <label className="radioRow">
              <input type="radio" name="pay" checked={payment === "transfer"} onChange={() => setPayment("transfer")} />
              Перевод по номеру телефона
            </label>
          </fieldset>

          {errMsg && <div className="err">{errMsg}</div>}

          <div className="inlineActions">
            <button className="btn primary" type="submit">Отправить</button>
            <Link className="btn ghost" to="/applications">Отмена</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
