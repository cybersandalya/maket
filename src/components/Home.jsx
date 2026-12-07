import React from 'react';

const steps = ['Идея', 'Подход', 'Результат'];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">ЦИФРОВАЯ СРЕДА</p>
          <h1 id="hero-title">Создаём пространство<br className="hero-break" /> для ваших идей</h1>
          <p className="hero-description">
            Мы соединяем функциональность, выразительный визуальный язык и внимание к деталям.
          </p>
          <a className="button catalog" href="#features">Открыть каталог</a>
        </div>
        <figure className="hero-art">
          <div className="circle circle-green" aria-hidden="true" />
          <div className="circle circle-dark" aria-hidden="true" />
          <figcaption className="art-caption">ФОРМА • ЦВЕТ • СМЫСЛ</figcaption>
        </figure>
      </section>
      <ol className="steps" aria-label="Этапы работы">
        {steps.map((step, index) => (
          <li key={step}>
            <span className="step-number" aria-hidden="true">0{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </>
  );
}
