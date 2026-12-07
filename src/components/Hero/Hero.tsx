import React from 'react'
import { getImageUrl } from '../../utils';
import style from './Hero.module.scss';

export default function Hero():JSX.Element {
  return (
    <header className={style.hero} id="top">
      <div className={style.wrap}>
        <div>
          <span className={style.status}><i></i>Open to new opportunities</span>
          <p className={style.hello}>Hello, I&apos;m</p>
          <h1><span className={style.glitch} data-text="Herbert-Ken Ümera">Herbert-Ken Ümera</span></h1>
          <p className={style.role}>Full stack software engineer</p>
          <p className={style.intro}>I&apos;m a full stack software engineer with 6+ years of professional experience, working across Java, TypeScript and AI-assisted, agentic development. Currently open to new opportunities.</p>
          <div className={style.ctas}>
            <a className={`${style.btn} ${style.pri}`} href="#contact">Get in touch</a>
            <a className={`${style.btn} ${style.sec}`} href="#projects">See my projects</a>
          </div>
          <div className={style.facts}>
            <span><b>6+</b>years in industry</span>
            <span><b>5</b>companies</span>
            <span><b>Java · TS</b>core stack</span>
          </div>
        </div>
        <div className={style.portrait}>
          <span className={`${style.tick} ${style.a}`}></span><span className={`${style.tick} ${style.b}`}></span>
          <div className={style.cut}><div className={style.in}><img src={getImageUrl("hero/heroImage.webp")} alt="Portrait of Herbert-Ken Ümera" width="2048" height="1365" /></div></div>
        </div>
      </div>
    </header>
  )
}
