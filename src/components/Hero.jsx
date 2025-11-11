import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../portfolioData';

function CoderSVG(){ 
  return (
    <svg width='300' height='300' viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg' className='coder-svg'>
      <g>
        <rect x='30' y='110' rx='10' ry='10' width='240' height='110' fill='#071322'/>
        <rect x='60' y='36' rx='8' ry='8' width='180' height='96' fill='#0d1724'/>
        <rect x='86' y='56' width='128' height='56' fill='#06121a' />
        <g className='code-lines' fill='none' stroke='#60a5fa' strokeWidth='3'>
          <path d='M100 76 L200 76' />
          <path d='M100 94 L176 94' />
          <path d='M100 112 L144 112' />
        </g>
        <ellipse cx='150' cy='220' rx='36' ry='10' fill='#0ea5e9' opacity='0.12' />
      </g>
    </svg>
  )
}

export default function Hero(){
  return (
    <section className='pt-12 grid md:grid-cols-2 gap-8 items-center'>
      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
        <div className='text-sky-400 text-sm font-medium'>{profile.title}</div>
        <h1 className='text-4xl md:text-5xl font-extrabold mt-3 tracking-tight'>{profile.name}</h1>
        <p className='mt-4 text-slate-300 max-w-xl leading-relaxed'>{profile.summary}</p>
        <div className='mt-6 flex gap-3 items-center'>
          <a href={profile.socials.github} target='_blank' rel='noreferrer' className='px-4 py-2 rounded-md bg-sky-600 hover:bg-sky-500'>GitHub</a>
          <a href='/public/resume.pdf' download className='px-4 py-2 rounded-md bg-sky-600 hover:bg-sky-500'>Download Resume</a>
        </div>
      </motion.div>
      <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.7}} className='flex justify-center'>
        <CoderSVG />
      </motion.div>
    </section>
  )
}
