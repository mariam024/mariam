import Navbar from './components/Navbar';
import Hero from './sections/Hero'; import About from './sections/About'; import Skills from './sections/Skills';
import Projects from './sections/Projects'; import Experience from './sections/Experience'; import Contact from './sections/Contact';
// ترتيب الأقسام في الصفحة. غيّري الترتيب أو شيلي سطر لو عايزة
export default function App() {
  return (<><Navbar/><main><Hero/><About/><Skills/><Projects/><Experience/><Contact/></main><footer>© 2026 Mariam Mohammed. Built with React.</footer></>);
}
