import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, setAuth } from "../services/api";
import Slider from "../components/Slider";

export default function Login() {
  const nav = useNavigate();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");

    try {
      const data = await api.login({ login, password });
      setAuth(data.token, data.role);
      nav(data.role === "admin" ? "/admin" : "/applications");
    } catch (err) {
      setErrMsg(err?.response?.data?.error || "Ошибка входа");
    }
  };

  return (
    <div className="pageNarrow">
      <div className="card formCard">
        <p className="eyebrow">Вход</p>
        <h2>Авторизация в портале</h2>
        <p className="muted">Введите логин и пароль. Админ по умолчанию: Admin / KorokNET.</p>

        <form onSubmit={onSubmit} className="form">
          <label className="field">
            <span>Логин</span>
            <input value={login} onChange={(e) => setLogin(e.target.value)} placeholder="Введите логин" />
          </label>

          <label className="field">
            <span>Пароль</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Введите пароль" />
          </label>

          {errMsg && <div className="err">{errMsg}</div>}

          <div className="inlineActions">
            <button className="btn primary" type="submit">Войти</button>
            <Link className="btn ghost" to="/register">Регистрация</Link>
          </div>
        </form>
      </div>

      <div className="card">
        <p className="eyebrow">Слайдер 3с</p>
        <Slider />
      </div>
    </div>
  );
}
