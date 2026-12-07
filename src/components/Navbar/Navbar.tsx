import React, { useEffect, useState } from 'react';

import style from './Navbar.module.scss';

export default function Navbar():JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const closeOnLink = (e: React.MouseEvent<HTMLUListElement>): void => {
    if ((e.target as HTMLElement).closest('a')) setIsMenuOpen(false);
  };

  return (
    <nav className={style.nav}>
      <div className={style.wrap}>
        <a className={style.logo} href="#top">HK<b>Ü</b></a>
        <button
          className={style.menu}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="links"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
        <ul className={`${style.links} ${isMenuOpen ? style.open : ''}`} id="links" onClick={closeOnLink}>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#tooling">AI tooling</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}
