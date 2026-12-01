import Reveal from '../components/Reveal';
import './Experience.css';
// ✏️ عدّلي الخبرات والتعليم هنا (الأحدث فوق)
const items = [
  { when: 'Jul 2025 – Feb 2026', what: 'Frontend Development Trainee', where: 'Route Academy', note: 'Built React apps with reusable components, REST APIs, authentication and protected routes. Used Git/GitHub and debugging techniques.' },
  { when: 'Jun – Jul 2025', what: 'React Development Trainee', where: 'Information Technology Institute (ITI)', note: 'Built responsive React apps with modern JavaScript, reusable components and external API integration.' },
  { when: 'Sep – Oct 2024', what: 'Web Design Trainee', where: 'National Telecommunication Institute (NTI)', note: 'Built responsive sites with HTML5, CSS3 and JavaScript, with interactive features and API integration.' },
  { when: '2022 – Jun 2026', what: 'B.Sc. Computer Information Technology', where: 'Egyptian E-Learning University', note: 'Bachelor of Computer Information Technology.' },
];
export default function Experience() {
  return (
    <section id="experience" className="band"><div className="wrap">
      <Reveal><h2 className="title">Experience &amp; education</h2></Reveal>
      <ol className="tl">{items.map((t, i) => (
        <li key={t.what}><Reveal delay={i * .08}><span className="when">{t.when}</span><h3>{t.what}</h3><b>{t.where}</b><p>{t.note}</p></Reveal></li>
      ))}</ol>
      <Reveal><p className="note">Certifications: Frontend Development Diploma (Route Academy), Web Development Using React (ITI), Web Design Training (NTI). Languages: Arabic (native), English (intermediate).</p></Reveal>
    </div></section>
  );
}
