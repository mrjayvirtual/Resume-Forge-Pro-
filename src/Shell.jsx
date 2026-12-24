import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './shell.css';
import { SOCIALS } from './config.js';

export const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

const useClock = () => {
  const [t, setT] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i); }, []);
  return t;
};

// Midnight to 4:59 is night, not afternoon.
const greet = d => { const h = d.getHours(); return h >= 5 && h < 12 ? 'Good morning' : h >= 12 && h < 17 ? 'Good afternoon' : h >= 17 && h < 21 ? 'Good evening' : 'Good night'; };

const Orbs = () => (
  <div className='orbs'>
    {[0, 1, 2].map(i => (
      <motion.i key={i} className={'orb o' + i} animate={{ scale: [1, 1.25, 1], x: [0, 36 * (i - 1), 0], y: [0, -26, 0], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 10 + i * 3, repeat: Infinity, ease: 'easeInOut' }} />
    ))}
  </div>
);

const Writing = () => {
  const n = 5, seg = 0.9, wr = 0.8, T = n * seg, px = [], py = [], pt = [];
  for (let i = 0; i < n; i++) { px.push(30, 150); py.push(54 + i * 18, 54 + i * 18); pt.push(i * seg / T, (i * seg + wr) / T); }
  px.push(150); py.push(54 + (n - 1) * 18); pt.push(1);
  return (
    <svg width='240' height='180' viewBox='0 0 220 170' fill='none'>
      <rect x='10' y='10' width='200' height='150' rx='10' fill='#ffffff' />
      {[0, 1, 2, 3, 4].map(i => <motion.path key={i} d={'M30 ' + (50 + i * 18) + ' q 10 -8 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0'} stroke='#1e3a8a' strokeWidth='2' strokeLinecap='round' initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: wr, delay: i * seg, ease: 'linear' }} />)}
      <motion.text x='0' y='0' fontSize='24' initial={{ x: 30, y: 54 }} animate={{ x: px, y: py }} transition={{ duration: T, times: pt, ease: 'linear' }}>{'\u270d\ufe0f'}</motion.text>
    </svg>
  );
};

export default function Shell({ app, tagline, Logo, children }) {
  const k = 'mjv:' + app.toLowerCase().split(' ').join('-') + ':name';
  const t = useClock();
  const [name, setName] = useState(() => store.get(k));
  const [stage, setStage] = useState('splash');
  const [draft, setDraft] = useState('');
  const [bye, setBye] = useState(false);
  useEffect(() => { const id = setTimeout(() => setStage(name ? 'app' : 'ask'), 2800); return () => clearTimeout(id); }, []);
  useEffect(() => { if (!bye) return undefined; const id = setTimeout(() => setBye(false), 5400); return () => clearTimeout(id); }, [bye]);
  const enter = v => { const n = (v || '').trim(); setName(n); store.set(k, n); setStage('app'); };
  const who = name || 'friend';
  const links = [['LinkedIn', SOCIALS.linkedin], ['GitHub', SOCIALS.github], ['Email', SOCIALS.email ? 'mailto:' + SOCIALS.email : '']].filter(x => x[1]);
  return (
    <div className='shell'>
      <Orbs />
      <div className='clock'><b>{t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</b>{t.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })}</div>
      <AnimatePresence mode='wait'>
        {stage === 'splash' && (
          <motion.div key='s' className='center' exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: 0.4 }}>
            <Logo size={130} />
            <motion.h1 className='brand' initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>{app}</motion.h1>
            <motion.p className='mut' initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}>{tagline}</motion.p>
          </motion.div>
        )}
        {stage === 'ask' && (
          <motion.form key='a' className='center' onSubmit={e => { e.preventDefault(); enter(draft); }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <Logo size={64} />
            <h2 style={{ margin: 0 }}>{greet(t)}.</h2>
            <p className='mut'>What should I call you?</p>
            <input className='nameIn' autoFocus value={draft} onChange={e => setDraft(e.target.value)} placeholder='Your name, or anything you like' maxLength={30} />
            <div className='row'><button className='btn' type='submit'>Continue</button><button className='btn ghost' type='button' onClick={() => enter('')}>Skip</button></div>
          </motion.form>
        )}
        {stage === 'app' && (
          <motion.main key='m' className='main' initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <header className='head'><Logo size={44} /><div><h2 className='hello'>{greet(t)}, <span>{who}</span></h2><p className='mut'>{tagline} <button className='link' onClick={() => setStage('ask')}>change name</button></p></div></header>
            {children}
            <footer className='sig'>Crafted by <b>MrJayVirtual</b> \u00b7 JayVirtual \u2014 Creativity Meets Technology
              <div className='soc'>{links.map(l => <a key={l[0]} href={l[1]} target='_blank' rel='noreferrer'>{l[0]}</a>)}<button className='link' onClick={() => setBye(true)}>{'Sign off \u270d\ufe0f'}</button></div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {bye && (
          <motion.div key='bye' className='bye' initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBye(false)}>
            <Writing />
            <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4.2 }}>See you soon, {who}.</motion.h2>
            <p className='mut'>Tap anywhere to stay</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
