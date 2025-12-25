import React from "react";
import { Link } from "react-router-dom";
import Slider from "../components/Slider";

const highlights = [
  { title: "Быстро", text: "Оставляй заявку за минуту и следи за статусом." },
  { title: "Чётко", text: "Все действия на одном экране без лишних переходов." },
  { title: "Прозрачно", text: "Администратор обновляет статусы, ты видишь изменения сразу." }
];

const steps = [
  "Зарегистрируйся или войди под своим логином.",
  "Выбери курс, дату старта и оплату, отправь заявку.",
  "Получай статус от администратора и оставляй отзыв после обучения."
];

export default function Home() {
  return (
    <div className="pageGrid">
      <section className="card heroBlock">
        <p className="eyebrow">Локальный портал обучения</p>
        <h1>Подача заявок и отслеживание статусов</h1>
        <div className="heroActions">
          <Link className="btn primary" to="/login">Войти</Link>
          <Link className="btn ghost" to="/register">Создать аккаунт</Link>
        </div>
        <div className="heroMeta">
          <span className="tag">Регистрация</span>
          <span className="tag">Заявка</span>
          <span className="tag">Статус / отзыв</span>
        </div>
      </section>

      <section className="infoGrid">
        {highlights.map((item) => (
          <article key={item.title} className="card infoCard">
            <div className="infoTitle">{item.title}</div>
            <div className="muted">{item.text}</div>
          </article>
        ))}
      </section>

      <section className="card sliderSection">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Галерея</p>
            <h3>Наши курсы</h3>
          </div>
        </div>
        <Slider />
      </section>

      <section className="card listCard">
        <h3>Шаги использования</h3>
        <ol className="stepsList">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <div className="muted">Интерфейс адаптирован под десктоп и мобильные устройства.</div>
      </section>
    </div>
  );
}

