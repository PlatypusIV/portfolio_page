import React, { useState } from "react";

import style from "./Experience.module.scss";
import history from "../../data/history.json";
import Tags from "../Tags/Tags";

export default function Experience(): JSX.Element {
  // The clicked job's timeline diamond stays lit (hover lights it too; click covers touch screens).
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className={style.band} id="experience">
      <div className={style.wrap}>
        <h2 className="rv">Work <span>experience</span></h2>
        <ol className={style.tl}>
          {history.map((job) => (
            <li
              key={job.organisation}
              className={`${style.job} rv ${job.current ? style.now : ""} ${active === job.organisation ? style.active : ""}`}
              onClick={() => setActive(active === job.organisation ? null : job.organisation)}
            >
              <div className={style.cut}><div className={style.in}>
                <header>
                  <h3>{job.role}<small>{job.organisation}</small></h3>
                  <span className={style.when}>{`${job.startDate} – ${job.endDate}`}</span>
                </header>
                <ul className={style.items}>
                  {job.experiences.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {job.tags && <Tags tags={job.tags} />}
              </div></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
