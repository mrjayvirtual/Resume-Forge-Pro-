import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './install.css';

const KEY = 'mjv:install:dismissed';
const standalone = () => { try { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (e) { return false; } };
const recentlyDismissed = () => { try { const t = Number(localStorage.getItem(KEY)); return !!t && Date.now() - t < 7 * 86400000; } catch (e) { return false; } };
const how = ios => (ios ? 'On iPhone or iPad: tap the Share button, then Add to Home Screen.' : 'On Android Chrome: open the menu, then Install app. On desktop Chrome or Edge: use the install icon in the address bar.');

export default function Install({ name, tag }) {
  const [evt, setEvt] = useState(null);
  const [show, setShow] = useState(false);
  const [help, setHelp] = useState(false);
  const [ios, setIos] = useState(false);
  const [late, setLate] = useState(false);
  const [done, setDone] = useState(standalone());

  useEffect(() => {
    if (standalone()) return undefined;
    const timers = [setTimeout(() => setLate(true), 5000)];
    const onPrompt = e => { e.preventDefault(); setEvt(e); if (!recentlyDismissed()) timers.push(setTimeout(() => setShow(true), 6000)); };
    const onInstalled = () => { setShow(false); setEvt(null); setDone(true); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) { setIos(true); if (!recentlyDismissed()) timers.push(setTimeout(() => setShow(true), 9000)); }
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); timers.forEach(clearTimeout); };
  }, []);

  const dismiss = () => { setShow(false); try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} };
  const install = async () => {
    if (!evt) { setShow(false); setHelp(true); return; }
    evt.prompt();
    try { await evt.userChoice; } catch (e) {}
    setShow(false);
    setEvt(null);
  };

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div className='inst' role='dialog' aria-label={'Install ' + name} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ type: 'spring', damping: 22 }}>
            <img src='/icons/icon-512.png' alt='' width='48' height='48' />
            <div className='it'><b>Install {name}</b><span>{ios ? 'Add it to your home screen for a full-screen app.' : (tag || 'Open it like an app, full screen and fast.')}</span></div>
            <div className='ib'>
              <button className='ibtn' onClick={install}>{ios ? 'How' : 'Install'}</button>
              <button className='ibtn ghost' onClick={dismiss}>Not now</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!done && late && !show && (
        <motion.button className='ipill' onClick={install} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 0.9, y: 0 }} whileHover={{ opacity: 1, scale: 1.04 }} whileTap={{ scale: 0.96 }} aria-label={'Install ' + name}>
          <img src='/icons/icon-512.png' alt='' width='18' height='18' /> Install app
        </motion.button>
      )}
      <AnimatePresence>
        {help && (
          <motion.div className='ihelp' onClick={() => setHelp(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className='ibox' onClick={e => e.stopPropagation()}>
              <img src='/icons/icon-512.png' alt='' width='56' height='56' />
              <b>Install {name}</b>
              <p>{how(ios)}</p>
              <button className='ibtn' onClick={() => setHelp(false)}>Got it</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
