// ═══════════════════════════════════════════════════════════════════
// src/data.jsx — Pure static data. Zero UI, zero side-effects.
// Change copy, add services or FAQ entries here — never inside components.
// ═══════════════════════════════════════════════════════════════════

// ── Tweak defaults ───────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "radius":      "regular",
  "palette":     ["#1b4332", "#2d6a4f", "#d8e9df"],
  "pattern":     false,
  "typeScale":   1,
  "heroVariant": "elegant"
}/*EDITMODE-END*/;

const PALETTE_OPTIONS = [
  ["#1b4332", "#2d6a4f", "#d8e9df"], // forest (default)
  ["#0c5a3f", "#1a8059", "#cfe9dc"], // emerald
  ["#2f4a3b", "#476a55", "#dde7df"], // sage
];

// Keyed by the dark/primary hex of each palette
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
  sharp:   { xs: "2px", sm: "2px",  md: "4px",  lg: "6px",  xl: "10px" },
  regular: { xs: "4px", sm: "8px",  md: "14px", lg: "22px", xl: "32px" },
  soft:    { xs: "8px", sm: "14px", md: "22px", lg: "32px", xl: "48px" },
};

// ── Media assets ─────────────────────────────────────────────────────
// Curated Unsplash royalty-free photos
const PHOTOS = {
  hero:    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=80&auto=format&fit=crop",
  before:  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80&auto=format&fit=crop",
  after:   "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80&auto=format&fit=crop",
  client1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop&crop=faces",
  client2: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop&crop=faces",
  client3: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop&crop=faces",
};

// ── Page content ─────────────────────────────────────────────────────
const SERVICES = [
  {
    num:   "01",
    kind:  "limpeza",
    title: "Limpeza & Profilaxia",
    desc:  "Higiene profissional com ultrassom, profilaxia e flúor. Indicada a cada 6 meses para prevenir cáries e doenças gengivais.",
  },
  {
    num:   "02",
    kind:  "clareamento",
    title: "Clareamento Dental",
    desc:  "Clareamento a laser ou de consultório, com resultados em até 4 tons mais claros já na primeira sessão e zero sensibilidade.",
  },
  {
    num:   "03",
    kind:  "aparelho",
    title: "Aparelhos Ortodônticos",
    desc:  "Aparelhos fixos, estéticos (transparentes) e alinhadores invisíveis. Avaliação 3D e planejamento digital incluso.",
  },
  {
    num:   "04",
    kind:  "extracao",
    title: "Extrações & Sisos",
    desc:  "Procedimentos minimamente invasivos, com anestesia confortável e protocolo de recuperação acelerada.",
  },
  {
    num:   "05",
    kind:  "implante",
    title: "Implantes Dentários",
    desc:  "Reabilitação completa com implantes de titânio e próteses de alta estética — devolvendo função e confiança ao seu sorriso.",
  },
  {
    num:   "06",
    kind:  "estetica",
    title: "Estética Avançada",
    desc:  "Lentes de contato dental, facetas e harmonização do sorriso. Design digital exclusivo para o seu rosto.",
  },
];

const DIFFERENTIALS = [
  {
    num:   "01",
    title: "Preço acessível",
    desc:  "Mensalidades a partir de R$ 89 e parcelamento em até 18x sem juros. Pacotes familiares com descontos progressivos.",
  },
  {
    num:   "02",
    title: "Atendimento humanizado",
    desc:  "Equipe que escuta antes de prescrever. Ambiente acolhedor, anestesia confortável e protocolo anti-ansiedade.",
  },
  {
    num:   "03",
    title: "Serviço de qualidade",
    desc:  "Dentistas especialistas com mais de 12 anos de experiência, equipamentos de última geração e biossegurança rigorosa.",
  },
];

const FAQS = [
  {
    q: "A avaliação inicial é mesmo gratuita?",
    a: "Sim. A primeira consulta inclui exame clínico, radiografia panorâmica digital quando necessário e um plano de tratamento detalhado, sem compromisso e sem cobrança.",
  },
  {
    q: "Vocês atendem convênios e planos odontológicos?",
    a: "Atendemos os principais planos odontológicos do mercado. Também oferecemos parcelamento próprio em até 18x sem juros para tratamentos particulares.",
  },
  {
    q: "Como funciona o parcelamento do tratamento?",
    a: "Você pode dividir em até 18x sem juros no cartão ou no boleto próprio da clínica. Após análise, definimos a melhor forma junto com você, sem letras miúdas.",
  },
  {
    q: "Qual a duração média de um tratamento de aparelho?",
    a: "O tempo varia conforme cada caso, mas tratamentos com alinhadores invisíveis costumam durar de 8 a 18 meses. Apresentamos a previsão completa já na primeira avaliação.",
  },
  {
    q: "Atendem crianças e adolescentes?",
    a: "Sim. Temos odontopediatra na equipe e ambiente preparado para o atendimento infantil, com abordagem lúdica e protocolo anti-ansiedade.",
  },
  {
    q: "Como faço para agendar uma avaliação?",
    a: "É só clicar em qualquer botão de WhatsApp da página ou preencher o formulário no final. Retornamos em até 30 minutos em horário comercial.",
  },
];

const TESTIMONIALS = [
  {
    quote:    "Tinha pavor de dentista e a equipe me recebeu com tanto carinho que fiz o tratamento completo sem medo. Atendimento humano de verdade.",
    name:     "Beatriz Almeida",
    role:     "Implante + clareamento",
    initials: "BA",
    photo:    "client1",
  },
  {
    quote:    "Procurei várias clínicas e a OdontoPro foi a única que apresentou um plano honesto, com preço justo e parcelamento que cabia no meu bolso.",
    name:     "Rafael Mendonça",
    role:     "Aparelho invisível",
    initials: "RM",
    photo:    "client2",
  },
  {
    quote:    "Resultado das lentes de contato superou minhas expectativas. Trabalho impecável, finalização perfeita. Indico de olhos fechados.",
    name:     "Camila Tavares",
    role:     "Lentes + harmonização",
    initials: "CT",
    photo:    "client3",
  },
];

const NAV_LINKS = [
  { href: "#servicos",     label: "Tratamentos"  },
  { href: "#diferenciais", label: "Por que nós"  },
  { href: "#antes-depois", label: "Resultados"   },
  { href: "#faq",          label: "Perguntas"    },
  { href: "#local",        label: "Localização"  },
];

const CONTACT = {
  whatsapp:  "(11) 9 9700-2200",
  waLink:    "https://wa.me/5511997002200",
  phone:     "(11) 4002-8922",
  phoneLink: "tel:+551140028922",
  email:     "contato@odontopro.com.br",
  instagram: "@odontopro.sp",
  address:   "Rua dos Pinheiros, 1.420 — sala 8\nPinheiros, São Paulo — SP · CEP 05422-002",
  hours:     "Seg. a Sex. · 08h às 20h\nSábado · 08h às 14h",
};
