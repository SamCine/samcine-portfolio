import React from 'react';
import { profile } from '../portfolioData';

export default function Header(){
  return (
    <header className="py-6 border-b border-slate-800">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6">
        <div className="text-xl font-bold tracking-wider">ABUBAKAR SAMUEL</div>
        <div className="flex items-center gap-6">
          <nav className="flex gap-3 items-center text-sky-400">
            <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.socials.x} target="_blank" rel="noreferrer">X</a>
            <a href={profile.socials.facebook} target="_blank" rel="noreferrer">Facebook</a>
          </nav>
          <a href="/">
            <img src="/public/logo.jpg" alt="logo" style={{width:70, height:'auto', marginLeft:20}}/>
          </a>
        </div>
      </div>
    </header>
  );
}
