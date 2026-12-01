import Reveal from '../components/Reveal';
import './Skills.css';
const skills = {
  'Frontend': ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
  'Frameworks & libraries': ['React.js', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'React Router', 'Context API'],
  'APIs & tools': ['REST APIs', 'Axios', 'Fetch API', 'Git/GitHub', 'Vite', 'npm', 'Vercel'],
  'Office & IT': ['Excel', 'Word', 'PowerPoint', 'Outlook', 'Troubleshooting', 'File & data management'],
};
export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <Reveal><h2 className="title">Skills</h2></Reveal>
      <div className="skill-grid">
        {Object.entries(skills).map(([group, items], i) => (
          <Reveal key={group} delay={i * .1}>
            {/* الكارد 1 و3 = tone-a (أزرق) ، الكارد 2 و4 = tone-b (وردي) */}
            <div className={`skill-box ${i % 2 === 0 ? 'tone-a' : 'tone-b'}`}>
              <h3>{group}</h3>
              <div className="chips">{items.map(s => <span key={s}>{s}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}