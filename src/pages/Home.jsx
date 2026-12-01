import { ArrowRight, ExternalLink, Mail, Phone, MapPin, Github, Linkedin, Sparkles } from 'lucide-react';
import Illustration from '../components/Illustration';
import { profile, skills, projects, timeline } from '../data/portfolio';
const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
export default function Home(){return(<>
  <section id="hero" className="hero wrap"><div className="copy"><p className="hi">Hi, I'm</p><h1>{profile.name}</h1><h2>{profile.title}</h2>
    <p className="lead">{profile.intro}</p><div className="row"><button className="btn pri" onClick={()=>go('work')}>View my work <ArrowRight size={16}/></button><button className="btn" onClick={()=>go('contact')}>Contact me</button></div></div>
    <div className="art"><Illustration/></div></section>
  <section id="about" className="band"><div className="wrap two"><div><h2 className="h">About me</h2><p className="lead">{profile.about}</p></div>
    <ul className="traits">{profile.traits.map((t,i)=><li key={t} style={{'--r':`${(i%3-1)*2}deg`}}><Sparkles size={14}/>{t}</li>)}</ul></div></section>
  <section id="skills" className="wrap"><h2 className="h">Skills</h2><div className="skillgrid">{Object.entries(skills).map(([k,v],i)=><div key={k} className={`sk s${i}`}><h3>{k}</h3><div className="chips">{v.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></section>
  <section id="work" className="wrap"><h2 className="h">Featured projects</h2>
    {projects.map((p,i)=><article key={p.title} className={`proj ${i%2?'flip':''}`}>
      <div className="mock" style={{'--c':`var(--${p.color})`}} aria-hidden="true"><div className="dots"><i/><i/><i/></div><strong>{p.title}</strong><small>{p.tag}</small></div>
      <div><h3>{p.title}</h3><p>{p.desc}</p><div className="chips">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
      <a className="btn pri" href={p.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a></div></article>)}
    <p className="note">GitHub repository links are not listed in the CV, so only live demos are shown. Add a <code>github</code> field in <code>src/data/portfolio.js</code> when ready.</p></section>
  <section id="journey" className="band"><div className="wrap"><h2 className="h">Experience &amp; education</h2><ol className="tl">{timeline.map(t=><li key={t.what}><span className="when">{t.when}</span><h3>{t.what}</h3><b>{t.where}</b><p>{t.note}</p></li>)}</ol>
    <p className="note">Certifications: Frontend Development Diploma (Route Academy), Web Development Using React (ITI), Web Design Training (NTI). Languages: Arabic (native), English (intermediate).</p></div></section>
  <section id="contact" className="wrap contact"><h2 className="h big">Let's build something friendly together.</h2><div className="two">
    <ul className="cl"><li><Mail size={18}/><a href={`mailto:${profile.email}`}>{profile.email}</a></li><li><Phone size={18}/><a href={`tel:${profile.phone.replace(/\s/g,'')}`}>{profile.phone}</a></li><li><MapPin size={18}/>{profile.location}</li></ul>
    <div className="row"><a className="btn" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a className="btn pri" href={`mailto:${profile.email}`}><Mail size={16}/> Email me</a></div></div></section></>);}
