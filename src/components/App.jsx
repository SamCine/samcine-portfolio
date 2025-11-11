import React from 'react';
import Header from "./Header";
import Hero from "./Hero";
import Projects from "./Projects";
import Skills from "./Skills";
import Achievements from "./Achievements";
import Footer from "./Footer";

export default function App(){
  return (
    <div className="bg-very-dark text-white min-h-screen font-sans">
      <Header />
      <main className="max-w-5xl mx-auto px-6">
        <Hero />
        <Projects />
        <Skills />
        <Achievements />
      </main>
      <Footer />
    </div>
  )
}
