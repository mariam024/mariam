import './Illustration.css';
// رسمة البنت: SVG مرسوم بالكود. الألوان المتغيرة (var) بتتغير مع الثيم.
// ألوان البشرة والشعر والبنطلون ثابتة هنا لو حبيتي تغيريها.
const S = { stroke: 'var(--heading)', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
const SKIN = '#F6CBB2', HAIR = '#2A2F4A', PANTS = '#2F4377';
export default function Illustration() {
  return (
    <svg viewBox="0 0 560 440" className="illo" role="img" aria-label="رسمة بنت بتشتغل على لابتوب">
      {/* الشباك */}
      <g className="win"><path d="M40 330V120a70 70 0 0 1 140 0v210z" fill="var(--secondary)" opacity=".55" {...S}/>
        <path d="M110 50v280M40 190h140" fill="none" {...S}/>
        <path className="cloud" d="M60 150q0-18 20-18 6-14 24-8 18-4 22 14 14 2 14 14H60z" fill="var(--surface)" {...S} strokeWidth="2.5"/></g>
      {/* الرف والكتب والنبتة */}
      <g><rect x="360" y="92" width="170" height="9" rx="3" fill="var(--surface)" {...S}/>
        <rect x="378" y="44" width="16" height="48" fill="var(--primary)" {...S}/><rect x="396" y="52" width="14" height="40" fill="var(--accent)" {...S}/><rect x="412" y="48" width="15" height="44" fill="var(--secondary)" {...S}/>
        <path d="M480 92l-4-26h34l-4 26z" fill="var(--accent)" {...S}/>
        <g className="plant"><path d="M493 66q-22-18-8-42 14 18 8 42zM493 66q20-14 18-38-18 12-18 38z" fill="var(--primary)" {...S}/></g></g>
      {/* اللمبة */}
      <g className="lamp"><path d="M290 0v70" fill="none" {...S}/><path d="M255 112q35-52 70 0z" fill="var(--accent)" {...S}/><circle cx="290" cy="118" r="6" fill="#FFE9A8" stroke="var(--heading)" strokeWidth="2"/></g>
      {/* الأرضية */}
      <path d="M30 392h500" fill="none" {...S}/><ellipse cx="300" cy="392" rx="190" ry="9" fill="var(--secondary)" opacity=".5"/>
      {/* البين باج */}
      <path d="M150 392C100 320 140 220 250 200c100-18 190 40 180 192z" fill="var(--primary)" {...S}/>
      <path d="M200 380c-20-50-5-110 40-140" fill="none" stroke="var(--heading)" strokeWidth="2" opacity=".35"/>
      {/* الرجلين */}
      <path d="M270 300l95-14 12 62-26 6-6-36-68 8z" fill={PANTS} {...S}/>
      <path d="M360 350l26-6 22 22q-6 14-30 12l-18-4z" fill="var(--accent)" {...S}/>
      {/* الجسم (سويتر) */}
      <path d="M262 190c-14 40-8 84 14 112l62-8c-6-40-12-80-26-110z" fill="var(--accent)" {...S}/>
      {/* الدراع */}
      <path d="M318 215l52 38-8 14-60-26z" fill="var(--accent)" {...S}/><circle cx="372" cy="262" r="9" fill={SKIN} {...S}/>
      {/* اللابتوب */}
      <path d="M356 266l-12-82 76-10 10 84z" fill="var(--surface)" {...S}/>
      <circle className="glow" cx="388" cy="222" r="9" fill="var(--primary)"/>
      <path d="M350 270l106-10 10 12-112 12z" fill="var(--secondary)" {...S}/>
      {/* الرقبة والراس */}
      <path d="M296 160v26h20v-24z" fill={SKIN} {...S}/>
      <path d="M262 200c-14-40-10-80 8-100l24 40z" fill={HAIR} {...S}/>
      <circle cx="302" cy="126" r="38" fill={SKIN} {...S}/>
      <circle cx="326" cy="84" r="19" fill={HAIR} {...S}/>
      <path d="M262 122c-2-38 26-56 54-46 28 8 32 36 28 50-22-4-42-14-52-30-6 16-16 24-30 26z" fill={HAIR} {...S}/>
      <circle cx="322" cy="128" r="3.4" fill="var(--heading)"/><path d="M314 117q8-5 16 0" fill="none" stroke="var(--heading)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M325 146q9 6 17-2" fill="none" {...S} strokeWidth="2.5"/><circle cx="336" cy="138" r="6" fill="var(--accent)" opacity=".6"/>
      {/* كوباية بتطلع بخار */}
      <g transform="translate(170 340)"><rect x="0" y="0" width="30" height="34" rx="5" fill="var(--surface)" {...S}/><path d="M30 8q14 2 0 18" fill="none" {...S}/>
        <path className="steam" d="M8 -6q6-10 0-18M20 -6q6-10 0-18" fill="none" stroke="var(--heading)" strokeWidth="2.5" strokeLinecap="round" opacity=".5"/></g>
    </svg>
  );
}
