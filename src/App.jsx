import React, { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import { sections } from './sections.js';

function readSection() {
  return sections.find(({ id }) => `#${id}` === window.location.hash) ?? sections[0];
}

export default function App() {
  const [section, setSection] = useState(readSection);

  useEffect(() => {
    function onHashChange() {
      setSection(readSection());
    }

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="site">
      <Header activeId={section.id} />
      <main>
        {section.id === 'home' ? (
          <Home />
        ) : (
          <section className="section-page" aria-labelledby="section-title">
            <h1 id="section-title">{section.label}</h1>
            <p>{section.description}</p>
            <a className="button" href="#home">На главную</a>
          </section>
        )}
      </main>
      <footer className="variant">ВАРИАНТ 11 &nbsp;/&nbsp; 30</footer>
    </div>
  );
}
