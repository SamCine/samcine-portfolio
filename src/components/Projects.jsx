import React from 'react';
import { projects } from '../portfolioData';
import { motion } from 'framer-motion';

export default function Projects(){
  return (
    <section className='mt-12'>
      <h2 className='text-2xl font-semibold mb-4'>Projects</h2>
      {projects.map(p => (
        <motion.article key={p.name} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className='mb-6 p-4 bg-slate-800 rounded-md'>
          <h3 className='text-lg font-bold'>{p.name}</h3>
          <p className='mt-2 text-slate-300'>{p.description}</p>
          <div className='mt-2 text-sm text-slate-400'>Tech: {p.tech.join(', ')} — Role: {p.role}</div>
        </motion.article>
      ))}
    </section>
  );
}
