import React from 'react';
import { skills, proficiency } from '../portfolioData';
import { motion } from 'framer-motion';

export default function Skills(){
  return (
    <section className='mt-12 grid md:grid-cols-2 gap-8 items-start'>
      <div>
        <h2 className='text-2xl font-semibold mb-4'>Skills</h2>
        <div className='grid grid-cols-3 gap-3'>
          {skills.map(s => (
            <motion.div key={s} whileHover={{scale:1.05}} className='p-3 bg-slate-800 rounded-md flex items-center justify-center'>
              <img src={`/public/${s}.svg`} alt={s} style={{width:72, height:72}} />
            </motion.div>
          ))}
        </div>
      </div>
      <div>
        <h2 className='text-2xl font-semibold mb-4'>Proficiency</h2>
        {proficiency.map(p => (
          <div key={p.name} className='mb-4'>
            <div className='flex justify-between mb-1'><div>{p.name}</div><div>{p.value}%</div></div>
            <div className='w-full bg-slate-700 h-3 rounded-full'>
              <div className='h-3 rounded-full bg-sky-600' style={{width: `${p.value}%`}}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
