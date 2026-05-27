// OdontoPro Landing Page — main App
// Premium dental clinic, conversion-focused

const { useState, useEffect, useRef, useCallback } = React;

// ─── Tweak defaults ───────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "radius": "regular",
  "palette": ["#1b4332", "#2d6a4f", "#d8e9df"],
  "pattern": false,
  "typeScale": 1,
  "heroVariant": "elegant"
}/*EDITMODE-END*/;

// Palette is stored as an array (so TweakColor swatch state syncs cleanly)
// — we key off the dark color to pick the full token set.
const PALETTE_OPTIONS = [
  ["#1b4332", "#2d6a4f", "#d8e9df"], // forest (default)
  ["#0c5a3f", "#1a8059", "#cfe9dc"], // emerald
  ["#2f4a3b", "#476a55", "#dde7df"], // sage
];

const PALETTES = {
  "#1b4332": {
    "--green-900": "#0f2e22",
    "--green-800": "#1b4332",
    "--green-700": "#2d6a4f",
    "--green-600": "#3f8a6a",
    "--green-100": "#d8e9df",
    "--green-50":  "#ecf3ef",
    "--gold-600":  "#b8956a",
  },
  "#0c5a3f": {
    "--green-900": "#062e23",
    "--green-800": "#0c5a3f",
    "--green-700": "#1a8059",
    "--green-600": "#3aa379",
    "--green-100": "#cfe9dc",
    "--green-50":  "#e6f3ec",
    "--gold-600":  "#cdaa6f",
  },
  "#2f4a3b": {
    "--green-900": "#1e2d22",
    "--green-800": "#2f4a3b",
    "--green-700": "#476a55",
    "--green-600": "#638a73",
    "--green-100": "#dde7df",
    "--green-50":  "#eef2ec",
    "--gold-600":  "#a99070",
  },
};

const RADII = {
  sharp:    { xs: "2px",  sm: "2px",  md: "4px",  lg: "6px",  xl: "10px" },
  regular:  { xs: "4px",  sm: "8px",  md: "14px", lg: "22px", xl: "32px" },
  soft:     { xs: "8px",  sm: "14px", md: "22px", lg: "32px", xl: "48px" },
};

// ─── Helpers ──────────────────────────────────────────────────────────
function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -80px 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ─── Icons ────────────────────────────────────────────────────────────
const Icon = {
  arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  whatsapp: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" {...p}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.93.55 3.81 1.57 5.42L2 22l4.79-1.65a9.9 9.9 0 0 0 5.25 1.5h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.13-2.9-7s-4.36-2.94-7.02-2.94zm0 18.16h-.01a8.3 8.3 0 0 1-4.22-1.15l-.3-.18-3.13 1.08 1.07-3.07-.2-.32a8.18 8.18 0 0 1-1.26-4.4c0-4.55 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.25 8.25c0 4.55-3.7 8.03-8.45 8.03zm4.65-6.18c-.25-.13-1.5-.74-1.74-.82-.23-.09-.4-.13-.57.13-.17.25-.65.82-.8.99-.15.17-.3.19-.55.06-.25-.13-1.07-.4-2.05-1.27-.76-.68-1.27-1.51-1.42-1.76-.15-.25-.02-.39.11-.51.12-.11.25-.3.38-.44.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.38-.78-1.88-.21-.5-.42-.43-.57-.44h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12 0 1.25.91 2.45 1.04 2.62.13.17 1.79 2.73 4.33 3.83.61.26 1.08.42 1.45.54.61.19 1.16.17 1.6.1.49-.07 1.5-.61 1.71-1.21.21-.6.21-1.11.15-1.21-.06-.11-.23-.17-.49-.3z"/>
    </svg>
  ),
  check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" {...p}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  ),
  plus: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" width="16" height="16" {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  menu: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 21s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
  ),
  clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 2"/>
    </svg>
  ),
  phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72a2 2 0 0 1 1.72 2.02z"/>
    </svg>
  ),
  star: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" {...p}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  ),
  sparkle: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l2.5 2.5M16 16l2.5 2.5M5.5 18.5L8 16M16 8l2.5-2.5"/>
    </svg>
  ),
};

// Service icons — abstract, geometric (no literal teeth drawings)
const ServiceIcon = ({ kind }) => {
  const props = { viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round", width: "28", height: "28" };
  switch (kind) {
    case "limpeza": return (
      <svg {...props}><circle cx="16" cy="16" r="9"/><path d="M16 7v2M16 23v2M7 16h2M23 16h2"/><circle cx="16" cy="16" r="3.5" fill="currentColor" opacity=".15"/></svg>
    );
    case "extracao": return (
      <svg {...props}><path d="M11 6c-3 0-5 2-5 5 0 2 1 4 1 7 0 2 1 4 3 4s2-3 3-5h6c1 2 1 5 3 5s3-2 3-4c0-3 1-5 1-7 0-3-2-5-5-5"/></svg>
    );
    case "aparelho": return (
      <svg {...props}><path d="M5 13c2-2 5-3 11-3s9 1 11 3"/><path d="M5 19c2 2 5 3 11 3s9-1 11-3"/><circle cx="10" cy="16" r="1.4" fill="currentColor"/><circle cx="16" cy="16" r="1.4" fill="currentColor"/><circle cx="22" cy="16" r="1.4" fill="currentColor"/></svg>
    );
    case "clareamento": return (
      <svg {...props}><circle cx="16" cy="16" r="6"/><path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5L9.6 9.6M22.4 22.4l2.1 2.1M7.5 24.5L9.6 22.4M22.4 9.6l2.1-2.1"/></svg>
    );
    case "implante": return (
      <svg {...props}><path d="M10 5h12l-1 6h-2l-1 4h-2l-1 9-1-9h-2l-1-4h-2z"/><path d="M14 5v3M18 5v3"/></svg>
    );
    case "estetica": return (
      <svg {...props}><path d="M16 4c2 4 6 6 10 6-4 1-7 5-7 10 0-5-4-9-9-10 4-2 6-4 6-6z"/><circle cx="22" cy="22" r="3"/></svg>
    );
    default: return null;
  }
};

// ─── Components ──────────────────────────────────────────────────────
function Nav({ onMenuToggle, menuOpen }) {
  const scrolled = useScrolled();
  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">O</span>
          <span><b>Odonto</b><span>Pro</span></span>
        </a>
        <nav>
          <ul className="nav-links">
            <li><a href="#servicos">Tratamentos</a></li>
            <li><a href="#diferenciais">Por que nós</a></li>
            <li><a href="#antes-depois">Resultados</a></li>
            <li><a href="#faq">Perguntas</a></li>
            <li><a href="#local">Localização</a></li>
          </ul>
        </nav>
        <div className="nav-cta">
          <a href="#agendar" className="btn btn-ghost">Agendar avaliação</a>
          <a href="#agendar" className="btn btn-primary"><Icon.whatsapp className="wa-icon"/> WhatsApp</a>
          <button className="menu-toggle" onClick={onMenuToggle} aria-label="Abrir menu">
            {menuOpen ? <Icon.close/> : <Icon.menu/>}
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ open, onClose }) {
  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);
  return (
    <div className={"mobile-menu" + (open ? " open" : "")}>
      <ul>
        <li><a onClick={onClose} href="#servicos">Tratamentos</a></li>
        <li><a onClick={onClose} href="#diferenciais">Por que nós</a></li>
        <li><a onClick={onClose} href="#antes-depois">Resultados</a></li>
        <li><a onClick={onClose} href="#faq">Perguntas</a></li>
        <li><a onClick={onClose} href="#local">Localização</a></li>
      </ul>
      <a href="#agendar" onClick={onClose} className="btn btn-primary">
        <Icon.whatsapp className="wa-icon"/> Pedir orçamento
      </a>
    </div>
  );
}

// Hero SVG art — abstract gradient composition evocative of a smile arc
function HeroArt({ variant }) {
  if (variant === "minimal") {
    return (
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="gA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--green-100)"/>
            <stop offset="100%" stopColor="var(--cream-100)"/>
          </linearGradient>
          <linearGradient id="gB" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--green-700)" stopOpacity=".25"/>
            <stop offset="100%" stopColor="var(--green-800)" stopOpacity=".05"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#gA)"/>
        <circle cx="200" cy="260" r="140" fill="url(#gB)"/>
        <circle cx="200" cy="260" r="90" fill="none" stroke="var(--green-800)" strokeWidth=".8" opacity=".25"/>
        <path d="M80 360 Q200 440 320 360" fill="none" stroke="var(--green-800)" strokeWidth="1.2" opacity=".4"/>
      </svg>
    );
  }
  // elegant (default) — layered organic shapes
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="hgA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--green-100)"/>
          <stop offset="100%" stopColor="var(--cream-100)"/>
        </linearGradient>
        <radialGradient id="hgB" cx="0.7" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="var(--green-700)" stopOpacity=".4"/>
          <stop offset="100%" stopColor="var(--green-800)" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="hgC" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--gold-600)" stopOpacity=".5"/>
          <stop offset="100%" stopColor="var(--gold-600)" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#hgA)"/>
      <circle cx="280" cy="160" r="180" fill="url(#hgB)"/>
      <path d="M0 380 Q120 320 240 380 T480 380 L480 500 L0 500 Z" fill="var(--green-800)" opacity=".18"/>
      <path d="M0 420 Q140 360 280 420 T560 420 L560 500 L0 500 Z" fill="var(--green-700)" opacity=".22"/>
      <circle cx="180" cy="240" r="110" fill="none" stroke="var(--cream-100)" strokeWidth="1" opacity=".6"/>
      <circle cx="180" cy="240" r="70" fill="url(#hgC)" opacity=".7"/>
      <circle cx="180" cy="240" r="36" fill="var(--cream-100)" opacity=".85"/>
      <path d="M120 280 Q180 320 240 280" fill="none" stroke="var(--green-800)" strokeWidth="1.4" opacity=".5"/>
      {/* Sparkle accents */}
      <g opacity=".7">
        <circle cx="330" cy="100" r="3" fill="var(--gold-600)"/>
        <circle cx="60" cy="180" r="2" fill="var(--green-700)"/>
        <circle cx="340" cy="380" r="2.5" fill="var(--gold-600)"/>
      </g>
    </svg>
  );
}

// Unsplash photo with graceful SVG fallback if it fails to load
function Photo({ src, alt, className, style }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

// Curated free-stock Unsplash photo URLs (dental + portraits, royalty-free)
const PHOTOS = {
  hero:     "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=80&auto=format&fit=crop",
  before:   "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80&auto=format&fit=crop",
  after:    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80&auto=format&fit=crop",
  client1:  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop&crop=faces",
  client2:  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop&crop=faces",
  client3:  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop&crop=faces",
};

function Hero({ heroVariant }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="eyebrow hero-eyebrow reveal">Odontologia premium · São Paulo</div>
            <h1 className="display reveal d1">
              Sorrisos cuidados <em>com</em> arte<br/>e ciência.
            </h1>
            <p className="lede reveal d2">
              Tratamentos odontológicos personalizados, com tecnologia de ponta e o acolhimento que você merece — a um preço que cabe no seu plano.
            </p>
            <div className="hero-cta reveal d3">
              <a href="#agendar" className="btn btn-primary">
                <Icon.whatsapp className="wa-icon"/>
                Pedir orçamento no WhatsApp
              </a>
              <a href="#servicos" className="btn btn-ghost">
                Conhecer tratamentos <Icon.arrow className="arrow"/>
              </a>
            </div>
            <div className="hero-trust reveal d4">
              <div className="stat">
                <span className="num">12+</span>
                <div className="lbl">Anos de mercado</div>
              </div>
              <div className="stat">
                <span className="num">8.400</span>
                <div className="lbl">Pacientes atendidos</div>
              </div>
              <div className="stat">
                <span className="num">4,9★</span>
                <div className="lbl">Avaliação Google</div>
              </div>
            </div>
          </div>
          <div className="hero-art reveal d2">
            <HeroArt variant={heroVariant}/>
            <Photo src={PHOTOS.hero} alt="Paciente sorrindo após tratamento na OdontoPro" className="hero-photo"/>
            <div className="hero-badge tl">
              <div className="ico">✓</div>
              <div>
                <h4>Avaliação gratuita</h4>
                <p>Plano de tratamento sem compromisso</p>
              </div>
            </div>
            <div className="hero-badge br">
              <div className="ico">★</div>
              <div>
                <h4>4,9 de 5 no Google</h4>
                <p>com mais de 600 avaliações</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Servicos ────────────────────────────────────────────────────────
const SERVICES = [
  { num: "01", kind: "limpeza", title: "Limpeza & Profilaxia", desc: "Higiene profissional com ultrassom, profilaxia e flúor. Indicada a cada 6 meses para prevenir cáries e doenças gengivais." },
  { num: "02", kind: "clareamento", title: "Clareamento Dental", desc: "Clareamento a laser ou de consultório, com resultados em até 4 tons mais claros já na primeira sessão e zero sensibilidade." },
  { num: "03", kind: "aparelho", title: "Aparelhos Ortodônticos", desc: "Aparelhos fixos, estéticos (transparentes) e alinhadores invisíveis. Avaliação 3D e planejamento digital incluso." },
  { num: "04", kind: "extracao", title: "Extrações & Sisos", desc: "Procedimentos minimamente invasivos, com anestesia confortável e protocolo de recuperação acelerada." },
  { num: "05", kind: "implante", title: "Implantes Dentários", desc: "Reabilitação completa com implantes de titânio e próteses de alta estética — devolvendo função e confiança ao seu sorriso." },
  { num: "06", kind: "estetica", title: "Estética Avançada", desc: "Lentes de contato dental, facetas e harmonização do sorriso. Design digital exclusivo para o seu rosto." },
];

function Servicos() {
  return (
    <section id="servicos" className="section section-tint">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Tratamentos</div>
          <h2 className="display">
            Cuidado completo, <em>do básico</em><br/>ao mais sofisticado.
          </h2>
          <p>
            Cada tratamento começa com uma avaliação clínica detalhada e termina com um plano sob medida. Sem cobrança escondida, sem pressa.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <article key={s.kind} className={`service-card reveal d${(i % 3) + 1}`}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
                <div className="ico"><ServiceIcon kind={s.kind}/></div>
                <div className="num">— {s.num}</div>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="#agendar" className="more">
                Saber mais <Icon.arrow width="14" height="14"/>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Diferenciais ───────────────────────────────────────────────────
const DIFFERENTIALS = [
  { num: "01", title: "Preço acessível", desc: "Mensalidades a partir de R$ 89 e parcelamento em até 18x sem juros. Pacotes familiares com descontos progressivos." },
  { num: "02", title: "Atendimento humanizado", desc: "Equipe que escuta antes de prescrever. Ambiente acolhedor, anestesia confortável e protocolo anti-ansiedade." },
  { num: "03", title: "Serviço de qualidade", desc: "Dentistas especialistas com mais de 12 anos de experiência, equipamentos de última geração e biossegurança rigorosa." },
];

function Diferenciais() {
  return (
    <section id="diferenciais" className="section section-deep">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Por que nos escolher</div>
          <h2 className="display">
            Três compromissos que <em>fazem</em><br/>toda a diferença.
          </h2>
        </div>
        <div className="diff-grid">
          {DIFFERENTIALS.map((d, i) => (
            <div key={d.num} className={`diff-card reveal d${i+1}`}>
              <div className="num">{d.num}</div>
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Antes/Depois ───────────────────────────────────────────────────
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const setFromEvent = useCallback((clientX) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const p = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
    setPos(p);
  }, []);

  useEffect(() => {
    const move = (e) => { if (dragging.current) setFromEvent(e.clientX ?? e.touches?.[0]?.clientX); };
    const up = () => { dragging.current = false; };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, [setFromEvent]);

  const start = (e) => {
    dragging.current = true;
    setFromEvent(e.clientX ?? e.touches?.[0]?.clientX);
  };

  return (
    <section id="antes-depois" className="section">
      <div className="container">
        <div className="ba-wrap">
          <div className="ba-meta reveal">
            <div className="eyebrow" style={{marginBottom:"16px"}}>Antes e depois</div>
            <h3 className="display">
              Resultados reais.<br/><em>Sorrisos transformados.</em>
            </h3>
            <p className="lede" style={{marginTop:"16px", fontSize:"18px"}}>
              Arraste o controle para comparar a transformação. Cada caso é único — o seu também será.
            </p>
            <ul>
              <li><Icon.check/> Mais de 2.400 transformações realizadas</li>
              <li><Icon.check/> Garantia de satisfação em todos os tratamentos</li>
              <li><Icon.check/> Acompanhamento pós-procedimento gratuito</li>
            </ul>
            <a href="#agendar" className="btn btn-primary" style={{marginTop:"36px"}}>
              <Icon.whatsapp className="wa-icon"/> Quero meu plano de tratamento
            </a>
          </div>
          <div ref={ref} className="ba-slider reveal d1" onMouseDown={start} onTouchStart={start}>
            {/* Fallback gradient layers — visible when photos fail to load */}
            <div className="side before"><span>antes</span></div>
            <div className="ba-after-clip" style={{clipPath: `inset(0 0 0 ${pos}%)`}}>
              <div className="side after" style={{position:"absolute", inset:0}}><span>depois</span></div>
            </div>
            {/* Real photos on top */}
            <Photo src={PHOTOS.before} alt="Sorriso antes do tratamento" className="photo before-photo"/>
            <div className="ba-after-clip" style={{clipPath: `inset(0 0 0 ${pos}%)`}}>
              <Photo src={PHOTOS.after} alt="Sorriso depois do tratamento" className="photo after-photo"/>
            </div>
            <span className="label l">Antes</span>
            <span className="label r">Depois</span>
            <div className="ba-handle" style={{left: pos + "%"}}>
              <div className="knob">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote: "Tinha pavor de dentista e a equipe me recebeu com tanto carinho que fiz o tratamento completo sem medo. Atendimento humano de verdade.",
    name: "Beatriz Almeida",
    role: "Implante + clareamento",
    initials: "BA",
    photo: "client1",
  },
  {
    quote: "Procurei várias clínicas e a OdontoPro foi a única que apresentou um plano honesto, com preço justo e parcelamento que cabia no meu bolso.",
    name: "Rafael Mendonça",
    role: "Aparelho invisível",
    initials: "RM",
    photo: "client2",
  },
  {
    quote: "Resultado das lentes de contato superou minhas expectativas. Trabalho impecável, finalização perfeita. Indico de olhos fechados.",
    name: "Camila Tavares",
    role: "Lentes + harmonização",
    initials: "CT",
    photo: "client3",
  },
];

function Testimonials() {
  return (
    <section className="section section-tint">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Quem confiou recomenda</div>
          <h2 className="display">
            Histórias de quem <em>já vive</em><br/>com o sorriso renovado.
          </h2>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`testimonial reveal d${i+1}`}>
              <div className="stars">
                {Array.from({length:5}).map((_,k) => <Icon.star key={k}/>)}
              </div>
              <blockquote>“{t.quote}”</blockquote>
              <div className="who">
                <div className="avatar">
                  <span>{t.initials}</span>
                  <Photo src={PHOTOS[t.photo]} alt={t.name}/>
                </div>
                <div>
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────
const FAQS = [
  { q: "A avaliação inicial é mesmo gratuita?", a: "Sim. A primeira consulta inclui exame clínico, radiografia panorâmica digital quando necessário e um plano de tratamento detalhado, sem compromisso e sem cobrança." },
  { q: "Vocês atendem convênios e planos odontológicos?", a: "Atendemos os principais planos odontológicos do mercado. Também oferecemos parcelamento próprio em até 18x sem juros para tratamentos particulares." },
  { q: "Como funciona o parcelamento do tratamento?", a: "Você pode dividir em até 18x sem juros no cartão ou no boleto próprio da clínica. Após análise, definimos a melhor forma junto com você, sem letras miúdas." },
  { q: "Qual a duração média de um tratamento de aparelho?", a: "O tempo varia conforme cada caso, mas tratamentos com alinhadores invisíveis costumam durar de 8 a 18 meses. Apresentamos a previsão completa já na primeira avaliação." },
  { q: "Atendem crianças e adolescentes?", a: "Sim. Temos odontopediatra na equipe e ambiente preparado para o atendimento infantil, com abordagem lúdica e protocolo anti-ansiedade." },
  { q: "Como faço para agendar uma avaliação?", a: "É só clicar em qualquer botão de WhatsApp da página ou preencher o formulário no final. Retornamos em até 30 minutos em horário comercial." },
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="faq-wrap">
          <div className="reveal">
            <div className="eyebrow" style={{marginBottom:"16px"}}>Perguntas frequentes</div>
            <h2 className="display" style={{fontSize:"clamp(36px,4.4vw,52px)"}}>
              Tudo o que você<br/>quer <em>saber antes</em><br/>de agendar.
            </h2>
            <p style={{marginTop:"24px", color:"var(--ink-500)", maxWidth:"36ch", lineHeight:1.6}}>
              Não encontrou sua dúvida? Fale com a nossa equipe pelo WhatsApp — respondemos pessoalmente.
            </p>
            <a href="#agendar" className="btn btn-ghost" style={{marginTop:"28px"}}>
              <Icon.whatsapp className="wa-icon" style={{color:"var(--green-700)"}}/>
              Falar com a clínica
            </a>
          </div>
          <div className="faq-list reveal d1">
            {FAQS.map((f, i) => (
              <div key={i} className={"faq-item" + (open === i ? " open" : "")}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span>{f.q}</span>
                  <span className="faq-toggle"><Icon.plus/></span>
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Localização ─────────────────────────────────────────────────────
function Local() {
  return (
    <section id="local" className="section section-tint">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Onde estamos</div>
          <h2 className="display">
            Bem no coração<br/>de <em>Pinheiros.</em>
          </h2>
        </div>
        <div className="local-grid">
          <div className="local-info reveal">
            <div className="local-row">
              <div className="ico"><Icon.pin width="20" height="20"/></div>
              <div>
                <h4>Endereço</h4>
                <p>Rua dos Pinheiros, 1.420 — sala 8<br/>Pinheiros, São Paulo — SP · CEP 05422-002</p>
              </div>
            </div>
            <div className="local-row">
              <div className="ico"><Icon.clock width="20" height="20"/></div>
              <div>
                <h4>Horários</h4>
                <p>Seg. a Sex. · 08h às 20h<br/>Sábado · 08h às 14h</p>
              </div>
            </div>
            <div className="local-row">
              <div className="ico"><Icon.phone width="20" height="20"/></div>
              <div>
                <h4>Contato</h4>
                <p>(11) 4002-8922 · WhatsApp (11) 9 9700-2200<br/>contato@odontopro.com.br</p>
              </div>
            </div>
            <div style={{display:"flex", gap:"12px", flexWrap:"wrap"}}>
              <a href="#agendar" className="btn btn-primary">
                <Icon.whatsapp className="wa-icon"/> Falar agora
              </a>
              <a href="#" className="btn btn-ghost">Ver rota no mapa <Icon.arrow className="arrow"/></a>
            </div>
          </div>
          <div className="map reveal d1">
            <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(45,106,79,.12)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="600" height="500" fill="url(#grid)"/>
              {/* fake streets */}
              <path d="M0 120 Q200 100 400 140 T600 160" fill="none" stroke="rgba(45,106,79,.25)" strokeWidth="14" strokeLinecap="round"/>
              <path d="M0 280 Q200 320 600 260" fill="none" stroke="rgba(45,106,79,.18)" strokeWidth="10" strokeLinecap="round"/>
              <path d="M150 0 Q140 250 200 500" fill="none" stroke="rgba(45,106,79,.22)" strokeWidth="12" strokeLinecap="round"/>
              <path d="M380 0 Q420 250 360 500" fill="none" stroke="rgba(45,106,79,.18)" strokeWidth="9" strokeLinecap="round"/>
              {/* blocks */}
              <rect x="40" y="170" width="80" height="80" fill="rgba(184,149,106,.15)" rx="4"/>
              <rect x="230" y="200" width="100" height="60" fill="rgba(184,149,106,.12)" rx="4"/>
              <rect x="420" y="320" width="120" height="80" fill="rgba(184,149,106,.18)" rx="4"/>
              <rect x="60" y="370" width="70" height="90" fill="rgba(184,149,106,.12)" rx="4"/>
            </svg>
            <div className="pin">
              <div className="pulse"></div>
              <div className="dot"></div>
            </div>
            <div className="toast">
              <div>
                <h4>OdontoPro · Pinheiros</h4>
                <p>2 min do metrô · estacionamento gratuito</p>
              </div>
              <a href="#" className="btn btn-ghost" style={{height:"38px", fontSize:"13px", padding:"0 14px"}}>Abrir maps</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Form / CTA final ────────────────────────────────────────────────
function CtaForm() {
  const [data, setData] = useState({ name: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!data.name.trim() || data.name.trim().length < 2) e.name = "Informe seu nome";
    if (!data.phone.trim() || data.phone.replace(/\D/g,'').length < 10) e.phone = "Informe um telefone válido";
    if (!data.service) e.service = "Selecione um tratamento";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const formatPhone = (v) => {
    const d = v.replace(/\D/g,'').slice(0,11);
    if (d.length <= 2) return d;
    if (d.length <= 6) return `(${d.slice(0,2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;
    return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
  };

  return (
    <section id="agendar" className="section">
      <div className="container">
        <div className="cta-form reveal">
          <div>
            <div className="eyebrow">Avaliação gratuita</div>
            <h2 className="display" style={{marginTop:"16px"}}>
              Vamos cuidar do<br/>seu sorriso <em>juntos.</em>
            </h2>
            <p className="lede">
              Preencha os dados ou fale direto pelo WhatsApp. Retornamos em até 30 minutos em horário comercial — sem robôs.
            </p>
            <div style={{marginTop:"32px", display:"flex", gap:"12px", flexWrap:"wrap"}}>
              <a href="#" className="btn btn-primary">
                <Icon.whatsapp className="wa-icon"/> WhatsApp direto
              </a>
              <a href="tel:+551140028922" className="btn btn-ghost">
                <Icon.phone width="16" height="16"/> (11) 4002-8922
              </a>
            </div>
          </div>
          {submitted ? (
            <div className="form">
              <div className="form-success">
                <div className="check"><Icon.check width="28" height="28"/></div>
                <h3>Obrigado, {data.name.split(" ")[0]}!</h3>
                <p>Recebemos seu pedido de avaliação.<br/>Em até 30 minutos entraremos em contato.</p>
                <a href="#" className="btn btn-primary" style={{marginTop:"12px"}}>
                  <Icon.whatsapp className="wa-icon"/> Adiantar pelo WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className={"field" + (errors.name ? " error" : "")}>
                <label htmlFor="f-name">Nome completo</label>
                <input id="f-name" type="text" value={data.name}
                  onChange={(e) => setData({...data, name: e.target.value})}
                  placeholder="Seu nome"/>
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>
              <div className="form-row">
                <div className={"field" + (errors.phone ? " error" : "")}>
                  <label htmlFor="f-phone">WhatsApp</label>
                  <input id="f-phone" type="tel" value={data.phone}
                    onChange={(e) => setData({...data, phone: formatPhone(e.target.value)})}
                    placeholder="(11) 9 0000-0000"/>
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
                <div className={"field" + (errors.service ? " error" : "")}>
                  <label htmlFor="f-svc">Tratamento</label>
                  <select id="f-svc" value={data.service}
                    onChange={(e) => setData({...data, service: e.target.value})}>
                    <option value="">Selecione</option>
                    <option>Limpeza & profilaxia</option>
                    <option>Clareamento</option>
                    <option>Aparelho ortodôntico</option>
                    <option>Extração / siso</option>
                    <option>Implante dentário</option>
                    <option>Estética / lentes</option>
                    <option>Outro / não sei</option>
                  </select>
                  {errors.service && <span className="error-text">{errors.service}</span>}
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-msg">Mensagem <span style={{textTransform:"none", color:"var(--ink-300)"}}>(opcional)</span></label>
                <textarea id="f-msg" value={data.message}
                  onChange={(e) => setData({...data, message: e.target.value})}
                  placeholder="Conte-nos o que você procura..."/>
              </div>
              <button type="submit" className="btn btn-primary">
                <Icon.whatsapp className="wa-icon"/> Quero minha avaliação gratuita
              </button>
              <div className="form-foot">
                Ao enviar você concorda com nossa <a href="#">política de privacidade</a>.<br/>
                Não compartilhamos seus dados.
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="brand">
              <span className="brand-mark">O</span>
              <span><b>Odonto</b><span style={{color:"var(--gold-600)", fontStyle:"italic"}}>Pro</span></span>
            </a>
            <p style={{marginTop:"20px"}}>
              Odontologia premium e humanizada. Cuidamos do seu sorriso com a mesma dedicação que cuidaríamos do nosso.
            </p>
          </div>
          <div>
            <h4>Tratamentos</h4>
            <ul>
              <li><a href="#servicos">Limpeza</a></li>
              <li><a href="#servicos">Clareamento</a></li>
              <li><a href="#servicos">Aparelho</a></li>
              <li><a href="#servicos">Implantes</a></li>
              <li><a href="#servicos">Estética</a></li>
            </ul>
          </div>
          <div>
            <h4>Clínica</h4>
            <ul>
              <li><a href="#diferenciais">Por que nós</a></li>
              <li><a href="#antes-depois">Resultados</a></li>
              <li><a href="#faq">Perguntas</a></li>
              <li><a href="#local">Localização</a></li>
            </ul>
          </div>
          <div>
            <h4>Contato</h4>
            <ul>
              <li><a href="#">WhatsApp (11) 9 9700-2200</a></li>
              <li><a href="#">(11) 4002-8922</a></li>
              <li><a href="#">contato@odontopro.com.br</a></li>
              <li><a href="#">@odontopro.sp</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 OdontoPro Odontologia · CNPJ 00.000.000/0001-00 · Resp. técnica Dra. Helena Cardoso CRO/SP 00000</span>
          <span>Feito com cuidado em São Paulo.</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  // Apply tweak vars on :root
  useEffect(() => {
    const root = document.documentElement;
    const palKey = Array.isArray(t.palette) ? t.palette[0] : t.palette;
    const pal = PALETTES[palKey] || PALETTES["#1b4332"];
    Object.entries(pal).forEach(([k, v]) => root.style.setProperty(k, v));
    const rad = RADII[t.radius] || RADII.regular;
    root.style.setProperty("--r-xs", rad.xs);
    root.style.setProperty("--r-sm", rad.sm);
    root.style.setProperty("--r-md", rad.md);
    root.style.setProperty("--r-lg", rad.lg);
    root.style.setProperty("--r-xl", rad.xl);
    // type scale
    document.body.style.fontSize = (16 * t.typeScale) + "px";
  }, [t]);

  useEffect(() => {
    document.documentElement.classList.toggle("surprise-pattern", !!t.pattern);
  }, [t.pattern]);

  return (
    <>
      <Nav onMenuToggle={() => setMenuOpen(!menuOpen)} menuOpen={menuOpen}/>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)}/>
      <main>
        <Hero heroVariant={t.heroVariant}/>
        <Servicos/>
        <Diferenciais/>
        <BeforeAfter/>
        <Testimonials/>
        <FAQ/>
        <Local/>
        <CtaForm/>
      </main>
      <Footer/>
      <a href="#agendar" className="wa-float" aria-label="Falar no WhatsApp">
        <Icon.whatsapp/>
      </a>

      <TweaksPanel title="Tweaks · OdontoPro">
        <TweakSection label="Cantos arredondados"/>
        <TweakRadio
          label="Raio"
          value={t.radius}
          options={["sharp", "regular", "soft"]}
          onChange={(v) => setTweak("radius", v)}
        />
        <TweakSection label="Surpreenda-me"/>
        <TweakColor
          label="Paleta"
          value={t.palette}
          options={PALETTE_OPTIONS}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakRadio
          label="Hero"
          value={t.heroVariant}
          options={["elegant", "minimal"]}
          onChange={(v) => setTweak("heroVariant", v)}
        />
        <TweakSlider
          label="Escala da tipografia"
          value={t.typeScale}
          min={0.9} max={1.15} step={0.05}
          onChange={(v) => setTweak("typeScale", v)}
        />
        <TweakToggle
          label="Padrão de fundo"
          value={t.pattern}
          onChange={(v) => setTweak("pattern", v)}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
