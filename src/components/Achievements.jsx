import React from 'react';
import { achievements } from '../portfolioData';

export default function Achievements(){
  return (
    <section className='mt-12 mb-12'>
      <h2 className='text-2xl font-semibold mb-4'>Achievements</h2>
      <div className='grid md:grid-cols-2 gap-4'>
        {achievements.map(a => (
          <div key={a.title} className='p-4 bg-slate-800 rounded-md'>
            <div className='font-bold'>{a.title}</div>
            <div className='text-sm text-slate-400'>{a.year}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
