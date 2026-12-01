import useReveal from '../hooks/useReveal';
// لفّي أي عنصر بـ <Reveal> عشان يظهر بأنيميشن. delay = تأخير بالثواني (اختياري)
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}s` }}>{children}</div>;
}
