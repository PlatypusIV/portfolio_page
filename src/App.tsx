import React from "react";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Projects/Projects";
import { PageScrollbar } from "./components/Scrollbar/NeonScrollbar";
import Skills from "./components/Skills/Skills";
import Tooling from "./components/Tooling/Tooling";
import useReveal from "./hooks/useReveal";

export default function App():JSX.Element {
  useReveal();

  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Experience />
        <Skills />
        <Projects />
        <Tooling />
        <Contact />
      </main>
      <Footer />
      <PageScrollbar />
    </>
  )
}
