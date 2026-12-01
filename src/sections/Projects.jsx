import { ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal';
import './Projects.css';
// ✏️ عدّلي المشاريع هنا. لو معاكي رابط GitHub ضيفي سطر  github: 'الرابط'
const projects = [
  { title: 'Study Station', tag: 'Graduation project', color: 'secondary', live: 'https://study-station-alpha.vercel.app', stack: ['React.js', 'REST APIs', 'Git/GitHub'],
    desc: 'A student productivity platform with a Pomodoro timer, study rooms, planner, library and an AI chatbot. Built with reusable components and REST APIs, in collaboration with backend developers.' },
  { title: 'Shopmart', tag: 'E-commerce app', color: 'accent', live: 'https://shopmart-mariams-projects-2d4c7ff0.vercel.app', stack: ['Next.js', 'REST APIs', 'Vercel'],
    desc: 'An e-commerce app with product listings, cart, wishlist, checkout, authentication and a responsive UI.' },
  { title: 'StayFinder', tag: 'Hotel discovery', color: 'primary', live: 'https://stay-finder-woad.vercel.app', stack: ['React.js', 'REST APIs', 'Tailwind CSS'],
    desc: 'A responsive hotel discovery app with search, authentication, favorites and dark mode, powered by external APIs.' },
];
export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <Reveal><h2 className="title">Featured projects</h2></Reveal>
      {projects.map((p, i) => (
        <Reveal key={p.title}><article className={`proj ${i % 2 ? 'flip' : ''}`}>
          <div className="mock" style={{ '--c': `var(--${p.color})` }} aria-hidden="true">
            <div className="dots"><i/><i/><i/></div><strong>{p.title}</strong><small>{p.tag}</small>
          </div>
          <div><h3>{p.title}</h3><p>{p.desc}</p><div className="chips tech">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
            <div className="row"><a className="btn main" href={p.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a>
              {p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}</div></div>
        </article></Reveal>
      ))}
    </section>
  );
}
