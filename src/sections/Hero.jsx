import { ArrowRight, Code2 } from 'lucide-react';
import mariam from '../assets/hero-mariam-cartoon.svg';
import './Hero.css';

// ✏️ عدّلي النصوص هنا
const name = 'Mariam Mohammed';
const title = 'Frontend Developer';
const intro = 'Computer Information Technology graduate who builds responsive, reusable React interfaces. I enjoy turning API data into clear, friendly web apps.';

export default function Hero() {
  return (
    <section id="hero" className="wrap hero">
      {/* النص */}
      <div className="hero-copy">
        <p className="hi">Hi, I'm</p>
        <h1>{name}</h1>
        <h2>{title}</h2>
        <p className="intro">{intro}</p>
        <div className="row">
          <a className="btn main" href="#projects">View my work <ArrowRight size={16} /></a>
          <a className="btn" href="#contact">Contact me</a>
        </div>
      </div>

      {/* الصورة + الزينة اللي وراها */}
      <div className="stage" aria-hidden="false">
        <span className="dots" aria-hidden="true" />            {/* نقط زينة */}
        <span className="circle" aria-hidden="true" />          {/* دايرة وردي */}
        <div className="arch" aria-hidden="true" />             {/* القوس الأزرق */}
        <img src={mariam} alt="Mariam Mohammed holding a laptop" className="person" />

        {/* كروت صغيرة بتطفو (✏️ غيري الكلام براحتك) */}
        <span className="float f1"><Code2 size={16} /> &lt;/&gt;</span>
        <span className="float f2">React</span>
        <span className="float f3">CSS</span>
      </div>
    </section>
  );
}