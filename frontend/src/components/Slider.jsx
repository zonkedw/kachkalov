import React, { useEffect, useState } from "react";

const slides = [
  { src: "/slider/1.jpg", alt: "Обучение онлайн 1" },
  { src: "/slider/2.jpg", alt: "Обучение онлайн 2" },
  { src: "/slider/3.jpg", alt: "Обучение онлайн 3" },
  { src: "/slider/4.jpg", alt: "Обучение онлайн 4" }
];

export default function Slider() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((v) => (v + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setIdx((v) => (v - 1 + slides.length) % slides.length);
  const next = () => setIdx((v) => (v + 1) % slides.length);

  return (
    <div className="sliderWrap" aria-label="Галерея">
      <button type="button" className="sliderBtn" onClick={prev} aria-label="Предыдущий слайд">
        ‹
      </button>

      <div className="sliderFrame">
        <img src={slides[idx].src} alt={slides[idx].alt} />
      </div>

      <button type="button" className="sliderBtn" onClick={next} aria-label="Следующий слайд">
        ›
      </button>
    </div>
  );
}

