import React from 'react';

import style from "./Projects.module.scss";
import projects from "../../data/projects.json";
import icons from "../../icons";
import ProjectCard from '../ProjectCard/ProjectCard';

const groups = [
  {key: "apps", title: "Apps", desc: "Web apps and tools, from small utilities to full stack projects.",
   icon: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>},
  {key: "games", title: "Games", desc: "Games and game prototypes.", icon: icons.game},
];

export default function Projects():JSX.Element {
  return (
    <section id="projects" className={style.band}>
      <div className={style.wrap}>
        <h2 className="rv">Side <span>projects</span></h2>
        {groups.map((group) => {
          const list = projects.filter((p) => p.cat === group.key);
          if (!list.length) return null;
          return (
            <div key={group.key} className={style.pgroup}>
              <div className={`${style.ghead} rv`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{group.icon}</svg>
                <div><h3>{group.title}</h3><p>{group.desc}</p></div>
                <span className={style.count}>{`${list.length} project${list.length > 1 ? "s" : ""}`}</span>
              </div>
              <div className={style.pgrid}>
                {list.map((project) => <ProjectCard key={project.title} project={project} />)}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  )
}
