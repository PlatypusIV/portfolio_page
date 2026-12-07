import React from "react";

import style from "./Skills.module.scss";
import categories from "../../data/skillset.json";

const icons: Record<string, JSX.Element> = {
  front: <><path d="M3 4h18v13H3zM8 21h8M12 17v4"/><path d="M8 9l-2 2 2 2M16 9l2 2-2 2"/></>,
  back: <><rect x="4" y="3" width="16" height="6"/><rect x="4" y="15" width="16" height="6"/><path d="M8 6h.01M8 18h.01M12 9v6"/></>,
  data: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
  ops: <path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>,
  game: <><path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6L14 14h-4l-1 1.6A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4z"/><path d="M7 11v3M5.5 12.5h3M16 12h.01M18 13.5h.01"/></>,
  desk: <><rect x="2" y="4" width="20" height="14"/><path d="M2 8h20M5 6h.01M8 6h.01M8 21h8M12 18v3"/><path d="M7 12l2 2-2 2M11 16h5"/></>,
  ai: <><rect x="6" y="6" width="12" height="12"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/></>,
};

export default function Skills(): JSX.Element {
  return (
    <section className={style.band} id="skills">
      <div className={style.wrap}>
        <h2 className="rv">Skills <span>&amp; stack</span></h2>
        <div className={style.grid}>
          {categories.map((cat) => (
            <div key={cat.key} className={`${style.cat} rv ${cat.key === "ai" ? style.ai : ""}`}>
              <div className={style.cut}><div className={style.in}>
                <h3><svg viewBox="0 0 24 24" aria-hidden="true">{icons[cat.key]}</svg>{cat.title}</h3>
                {cat.note && <p>{cat.note}</p>}
                <ul className={style.chips}>
                  {cat.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
