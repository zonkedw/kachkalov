import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import Slider from "../components/Slider";

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    login: "",
    password: "",
    full_name: "",
    phone: "",
    email: ""
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setServerError("");

    try {
      await api.register(form);
      nav("/login");
    } catch (err) {
      const data = err?.response?.data;
      if (data?.errors) setErrors(data.errors);
      else setServerError(data?.error || "Ошибка регистрации");
    }
  };

  return (
    <div className="pageNarrow">
      <div className="card formCard">
        <p className="eyebrow">Новый пользователь</p>
        <h2>Регистрация аккаунта</h2>
        <p className="muted">Минимум полей. Все проверки остаются на бекенде.</p>

        <form onSubmit={onSubmit} className="form">
          <label className="field">
            <span>Логин</span>
            <input name="login" value={form.login} onChange={onChange} placeholder="latin+digits, >=6" />
            {errors.login && <div className="err">{errors.login}</div>}
          </label>

          <label className="field">
            <span>Пароль</span>
            <input type="password" name="password" value={form.password} onChange={onChange} placeholder=">=8 символов" />
            {errors.password && <div className="err">{errors.password}</div>}
          </label>

          <label className="field">
            <span>ФИО</span>
            <input name="full_name" value={form.full_name} onChange={onChange} placeholder="Кириллица и пробелы" />
            {errors.full_name && <div className="err">{errors.full_name}</div>}
          </label>

          <label className="field">
            <span>Телефон</span>
            <input name="phone" value={form.phone} onChange={onChange} placeholder="8(XXX)XXX-XX-XX" />
            {errors.phone && <div className="err">{errors.phone}</div>}
          </label>

          <label className="field">
            <span>Email</span>
            <input name="email" value={form.email} onChange={onChange} placeholder="mail@example.com" />
            {errors.email && <div className="err">{errors.email}</div>}
          </label>

          {serverError && <div className="err">{serverError}</div>}

          <div className="inlineActions">
            <button className="btn primary" type="submit">Зарегистрироваться</button>
            <Link className="btn ghost" to="/login">У меня уже есть аккаунт</Link>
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
