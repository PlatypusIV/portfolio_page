import React from "react";

import style from "./Skills.module.scss";
import categories from "../../data/skillset.json";
import icons from "../../icons";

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
