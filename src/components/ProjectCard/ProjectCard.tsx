import React from 'react'
import { getImageUrl } from '../../utils';
import style from "./ProjectCard.module.scss";
import accent from '../../styles/accent.module.scss';
import Tags from '../Tags/Tags';

interface Props {
  project: Project;
}

interface Project {
  title: string;
  made: string;
  imageSource: string;
  description: string;
  skills: string[];
  liveDemo?: string;
  github: string;
}

const made: Record<string, {cls: string, label: string}> = {
  hand: {cls: accent.hand, label: "Hand-coded"},
  ai: {cls: accent.aiw, label: "AI-developed"},
};

export default function ProjectCard(props: Props):JSX.Element {
  const {title, imageSource, description, skills, liveDemo, github} = props.project;
  const kind = made[props.project.made];
  return (
    <article className={`${style.proj} rv ${kind.cls}`}>
      <div className={style.cut}><div className={style.in}>
        <div className={style.shot}>
          <span className={style.badge}>{kind.label}</span>
          <img src={getImageUrl(imageSource)} alt={`Screenshot of ${title}`} loading="lazy" />
        </div>
        <div className={style.pbody}>
          <h3>{title}</h3>
          <p>{description}</p>
          <Tags tags={skills} className={style.tags} />
          <div className={style.plinks}>
            {liveDemo && <a href={liveDemo} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </div></div>
    </article>
  )
}
