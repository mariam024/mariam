import { Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import './About.css';
// ✏️ عدّلي النصوص هنا
const about = 'I studied Computer Information Technology at Egyptian E-Learning University (graduating June 2026) and grew into frontend through hands-on training at NTI, ITI and Route Academy. I work with React.js, Next.js and Tailwind CSS, connect apps to REST APIs, and use Git/GitHub daily. I am detail-oriented, adaptable and quick to learn.';
const traits = ['Problem solving', 'Analytical thinking', 'Fast learning', 'Teamwork', 'Attention to detail', 'Communication'];
export default function About() {
  return (
    <section id="about" className="band"><div className="wrap about">
      <Reveal><h2 className="title">About me</h2><p>{about}</p></Reveal>
      <Reveal delay={.15}><ul className="traits">{traits.map((t, i) => <li key={t} style={{ '--r': `${(i % 3 - 1) * 2}deg` }}><Sparkles size={14}/>{t}</li>)}</ul></Reveal>
    </div></section>
  );
}
