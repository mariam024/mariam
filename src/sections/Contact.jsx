import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import Reveal from '../components/Reveal';
import './Contact.css';
// ✏️ بيانات التواصل
const email = 'mariamm0hammed91004@gmail.com', phone = '+20 102 875 5779', place = 'Fayoum, Egypt';
const github = 'https://github.com/mariam024', linkedin = 'https://www.linkedin.com/in/mariam-mohammed-339968304';
export default function Contact() {
  return (
    <section id="contact" className="wrap contact">
      <Reveal><h2 className="title big">Let's build something friendly together.</h2></Reveal>
      <Reveal delay={.1}><div className="c-grid">
        <ul className="c-list">
          <li><Mail size={18}/><a href={`mailto:${email}`}>{email}</a></li>
          <li><Phone size={18}/><a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>
          <li><MapPin size={18}/>{place}</li>
        </ul>
        <div className="row">
          <a className="btn" href={github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
          <a className="btn" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
          <a className="btn main" href={`mailto:${email}`}><Mail size={16}/> Email me</a>
        </div>
      </div></Reveal>
    </section>
  );
}
