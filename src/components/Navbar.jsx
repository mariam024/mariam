import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { applyTheme } from '../theme/colors';
import './Navbar.css';
// روابط القائمة: [id السكشن, الاسم اللي بيظهر]
const links = [['hero','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['experience','Experience'],['contact','Contact']];
export default function Navbar() {
  const [mode, setMode] = useState(() => localStorage.getItem('theme') || 'light'); // الافتراضي فاتح
  const [open, setOpen] = useState(false);
  useEffect(() => { applyTheme(mode); localStorage.setItem('theme', mode); }, [mode]);
  return (
    <header className="nav">
      <a href="#hero" className="logo" aria-label="Home">Mariam<span>.</span></a>
      <nav className={open ? 'open' : ''} aria-label="Main">
        {links.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t}</a>)}
      </nav>
      <div className="tools">
        <button className="round" onClick={() => setMode(mode === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">{mode === 'light' ? <Moon size={18}/> : <Sun size={18}/>}</button>
        <button className="round burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={18}/> : <Menu size={18}/>}</button>
      </div>
    </header>
  );
}
