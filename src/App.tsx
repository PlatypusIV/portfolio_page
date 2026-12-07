import React from "react";
import style from "./App.module.scss";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Tooling from "./components/Tooling/Tooling";
import useReveal from "./hooks/useReveal";

export default function App():JSX.Element {
  useReveal();

  return (
    <div className={style.App}>
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Tooling />
      <Contact />
    </div>
  )
}
