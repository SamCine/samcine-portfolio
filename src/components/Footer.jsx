import React from 'react';
import { profile } from '../portfolioData';

export default function Footer(){
  return (
    <footer className='mt-16 py-8 border-t border-slate-800'>
      <div className='max-w-5xl mx-auto px-6 text-center text-slate-400'>
        <div>Contact: {profile.email} • {profile.location}</div>
        <div className='mt-2'>© {new Date().getFullYear()} {profile.name} — The Algorithm Alchemist</div>
      </div>
    </footer>
  );
}
