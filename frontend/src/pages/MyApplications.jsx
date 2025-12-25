import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, clearAuth } from "../services/api";

function badgeClass(status) {
  if (status === "Новая") return "badge new";
  if (status === "Идет обучение") return "badge progress";
  if (status === "Обучение завершено") return "badge done";
  return "badge";
}

function payLabel(pay) {
  if (pay === "cash") return "Наличными";
  if (pay === "transfer") return "Переводом";
  return pay;
}

export default function MyApplications() {
  const nav = useNavigate();
  const [items, setItems] = useState([]);
  const [errMsg, setErrMsg] = useState("");
  const [drafts, setDrafts] = useState({});

  const load = async () => {
    setErrMsg("");
    try {
      const data = await api.myApplications();
      setItems(data);
      const initial = {};
      data.forEach((a) => { initial[a.id] = a.review_text || ""; });
      setDrafts(initial);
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

  const saveReview = async (id, text) => {
    try {
      await api.saveReview(id, text);
      load();
    } catch (err) {
      alert(err?.response?.data?.error || "Ошибка сохранения отзыва");
    }
  };

  return (
    <div className="pageGrid">
      <section className="card">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Заявки</p>
            <h2>Мои заявки и отзывы</h2>
            <p className="muted">Краткий список. Все действия на одном экране.</p>
          </div>
          <div className="inlineActions">
            <Link className="btn primary" to="/new-application">Новая заявка</Link>
            <button className="btn ghost" onClick={logout}>Выйти</button>
          </div>
        </div>

        {errMsg && <div className="err">{errMsg}</div>}

        <div className="list">
          {items.map((a) => (
            <article className="itemCard" key={a.id}>
              <header className="statusRow">
                <span className={badgeClass(a.status)}>{a.status}</span>
                <span className="pill">{payLabel(a.payment)}</span>
              </header>

              <div className="itemBody">
                <div className="muted">Курс</div>
                <div className="strong">{a.course_name}</div>
              </div>

              <label className="field">
                <span>Отзыв (после статуса «Обучение завершено»)</span>
                <textarea
                  value={drafts[a.id] ?? ""}
                  onChange={(e) => setDrafts((p) => ({ ...p, [a.id]: e.target.value }))}
                  disabled={a.status !== "Обучение завершено"}
                  placeholder="Напишите отзыв..."
                  rows={3}
                />
              </label>

              <div className="inlineActions">
                <button
                  className="btn"
                  disabled={a.status !== "Обучение завершено"}
                  onClick={() => saveReview(a.id, drafts[a.id] ?? "")}
                >
                  Сохранить отзыв
                </button>
                {a.review_text && <span className="muted">Сохранено ранее</span>}
              </div>
            </article>
          ))}

          {items.length === 0 && (
            <div className="emptyCard">
              Заявок пока нет. Нажмите «Новая заявка».
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
