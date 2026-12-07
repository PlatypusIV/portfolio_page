import React from 'react'
import { getImageUrl } from '../../utils';
import style from './Hero.module.scss';


export default function Hero():JSX.Element {
  return (<section className={style.container} id="top">
    <div className={style.content}>
        <h1>Hello! I am Herbert!</h1>
        <p>I&apos;m a full stack software engineer with 6+ years of professional experience, working across Java, TypeScript and AI-assisted, agentic development. Currently open to new opportunities.</p>
        {/* <a href="mailto:hkymera2@gmail.com">Contact email</a> */}
    </div>
    <div className={style.imageContainer}>
    <img src={getImageUrl("hero/heroImage.png")}
      alt="Image of me" 
      className={style.heroImage}
      />
    </div>
    <div className={style.topBlur}></div>
    <div className={style.bottomBlur}></div>
  </section>)
}
