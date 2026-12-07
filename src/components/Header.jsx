import React from 'react';
import { sections } from '../sections.js';

export default function Header({ activeId }) {
  return (
    <header className="header">
      <a className="logo" href="#home" aria-label="STACK — главная">STACK</a>
      <nav className="navigation" aria-label="Основная навигация">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            className={id === 'contact' ? 'button contact' : undefined}
            href={`#${id}`}
            aria-current={activeId === id ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
