import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { applyTheme } from '../theme/tokens';
const links=[['hero','Home'],['about','About'],['skills','Skills'],['work','Work'],['journey','Experience'],['contact','Contact']];
export default function Layout({children}){
  const [mode,setMode]=useState(()=>localStorage.getItem('theme')||'light'); const [open,setOpen]=useState(false);
  const nav=useNavigate(); const {pathname}=useLocation();
  useEffect(()=>{applyTheme(mode);localStorage.setItem('theme',mode);},[mode]);
  const go=id=>{setOpen(false); const jump=()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); if(pathname!=='/'){nav('/');setTimeout(jump,120);}else jump();};
  return(<>
    <a className="skip" href="#main">Skip to content</a>
    <header className="bar"><Link to="/" className="logo" aria-label="Mariam Mohammed home">M<span>.</span>M</Link>
      <nav className={open?'open':''} aria-label="Main">{links.map(([id,t])=><button key={id} onClick={()=>go(id)}>{t}</button>)}
        <NavLink to="/palette" onClick={()=>setOpen(false)}>Palette</NavLink></nav>
      <div className="tools"><button className="icon" onClick={()=>setMode(mode==='light'?'dark':'light')} aria-label={`Switch to ${mode==='light'?'dark':'light'} mode`}>{mode==='light'?<Moon size={18}/>:<Sun size={18}/>}</button>
        <button className="icon burger" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X size={18}/>:<Menu size={18}/>}</button></div></header>
    <main id="main" key={pathname} className="page">{children}</main>
    <footer className="foot"><p>© 2026 Mariam Mohammed. Built with React.</p></footer></>);
}
