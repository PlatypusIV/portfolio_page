import React, { useState } from 'react';
import style from './Contact.module.scss';

const email = "herbertkenumera@gmail.com";

export default function Contact():JSX.Element {
  const [copyLabel, setCopyLabel] = useState("Copy");

  const copyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Copy failed");
    }
    setTimeout(() => setCopyLabel("Copy"), 1800);
  };

  return (
    <>
      <section className={style.contact} id="contact">
        <div className={style.wrap}>
          <div className="rv">
            <h2>Get in <span>touch</span></h2>
            <p className={style.lead}>I&apos;m looking for my next full stack role. If you&apos;re hiring or want to talk shop, I&apos;d love to hear from you.</p>
          </div>
          <ul className={`${style.clist} rv`}>
            <li className={style.glow}><div className={style.cut}><div className={style.in}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></svg>
              <a href={`mailto:${email}`}>{email}</a>
              <button className={style.copy} type="button" onClick={copyEmail}>{copyLabel}</button>
            </div></div></li>
            <li className={style.glow}><div className={style.cut}><div className={style.in}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>
              <a href="https://www.linkedin.com/in/herbert-ken-ümera" target="_blank" rel="noopener noreferrer">linkedin.com/in/herbert-ken-ümera</a>
            </div></div></li>
            <li className={style.glow}><div className={style.cut}><div className={style.in}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.6 4.6 4.6 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C6 1.2 4.9 1.5 4.9 1.5a4.6 4.6 0 0 0-.1 3.6A5 5 0 0 0 3.4 8.7c0 5 3 6.2 6 6.5a3 3 0 0 0-.9 2.3V21"/></svg>
              <a href="https://github.com/PlatypusIV" target="_blank" rel="noopener noreferrer">github.com/PlatypusIV</a>
            </div></div></li>
          </ul>
        </div>
      </section>
      <footer className={style.footer}>
        <div className={style.footerWrap}>© 2026 Herbert-Ken Ümera</div>
      </footer>
    </>
  )
}
