/**
 * Project and site data. Kept separate from rendering logic (main.js)
 * so content can be edited without touching markup or behavior.
 */

const SITE_STATS = [
  { value: 4, suffix: '', label: 'Proyectos en producción' },
  { value: 10, suffix: '+', label: 'Tecnologías dominadas' },
  { value: 4, suffix: '', label: 'Sectores atendidos' },
  { value: 100, suffix: '%', label: 'Proyectos desplegados' },
];

const TYPE_ICONS = {
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18"/><circle cx="6.5" cy="7" r="0.6" fill="currentColor" stroke="none"/><circle cx="8.7" cy="7" r="0.6" fill="currentColor" stroke="none"/></svg>',
  admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="10" rx="1.5"/><rect x="14" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><rect x="3" y="17" width="7" height="3" rx="1.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v7a3 3 0 0 0 6 0V3M9 10v11M17 3c-1.5 0-3 1.3-3 4s1.5 4 3 4v10"/></svg>',
};

/**
 * Each `illustration` is a small inline SVG scene themed to the project,
 * layered above the card's gradient background.
 */
const PROJECTS = [
  {
    id: 'finde',
    name: 'Finde',
    category: 'Descubrimiento de eventos',
    typeKey: 'web',
    typeLabel: 'Web App',
    status: 'live',
    statusLabel: 'En producción',
    role: 'Desarrollador Full-Stack',
    period: '2026',
    description: 'El radar para descubrir fiestas, rooftops, beach parties y eventos cerca de ti en República Dominicana.',
    problem: 'Hoy, encontrar planes nocturnos confiables depende de flyers dispersos en redes sociales y grupos de WhatsApp sin organizar.',
    features: [
      'Mapa interactivo de eventos cercanos',
      'Filtros por categoría y fecha',
      'Confirmación de asistencia',
      'Panel de gestión para promotores',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    liveUrl: 'https://finde-proyect.vercel.app/',
    codeUrl: null,
    cover: {
      type: 'video',
      video: 'assets/video/finde-cover.mp4',
      tagline: 'Descubre lo que se mueve esta noche.',
    },
    colors: {
      bg: 'linear-gradient(160deg, #0a0a0f 0%, #120f18 55%, #0a0a0f 100%)',
      pattern: 'radial-gradient(circle at 22% 28%, rgba(255,120,150,0.16), transparent 42%), radial-gradient(circle at 80% 78%, rgba(255,175,90,0.12), transparent 45%), radial-gradient(circle at 62% 12%, rgba(160,110,255,0.12), transparent 38%)',
      accent: '#ff8aa0',
      text: '#fdf1e8',
      logo: 'radial-gradient(circle at 50% 50%, #ff8aa0 0 9%, transparent 9% 26%, rgba(255,175,120,0.85) 26% 30%, transparent 30% 50%, rgba(200,140,255,0.55) 50% 54%, transparent 54% 76%, rgba(255,255,255,0.3) 76% 80%, transparent 80%), radial-gradient(circle at 72% 26%, #ffb877 0 7%, transparent 7%), linear-gradient(160deg, #22101f, #2c1433)',
      logoRadius: '50%',
    },
    illustration: `
      <g transform="translate(150,110)">
        <path d="M0,0 L92,-22 A94,94 0 0,1 92,22 Z" fill="#ffb877" opacity="0.09"/>
        <circle r="30" fill="none" stroke="#ff8aa0" stroke-width="1" opacity="0.3"/>
        <circle r="60" fill="none" stroke="#ff8aa0" stroke-width="1" opacity="0.2"/>
        <circle r="92" fill="none" stroke="#ff8aa0" stroke-width="1" opacity="0.12"/>
      </g>
      <line x1="150" y1="110" x2="232" y2="68" stroke="#ece7df" stroke-width="0.75" opacity="0.25"/>
      <line x1="232" y1="68" x2="272" y2="148" stroke="#ece7df" stroke-width="0.75" opacity="0.2"/>
      <line x1="150" y1="110" x2="198" y2="192" stroke="#ece7df" stroke-width="0.75" opacity="0.2"/>
      <circle cx="150" cy="110" r="4.5" fill="#ff8aa0"/>
      <circle cx="232" cy="68" r="3.5" fill="#ffb877" opacity="0.9"/>
      <circle cx="272" cy="148" r="3.5" fill="#caa2ff" opacity="0.85"/>
      <circle cx="198" cy="192" r="3" fill="#ff8aa0" opacity="0.7"/>
    `,
  },
  {
    id: 'pata-boom',
    name: 'Pata Boom',
    logoImage: 'assets/img/pataboom-logo.png',
    category: 'Menú digital',
    typeKey: 'menu',
    typeLabel: 'Sitio web',
    status: 'live',
    statusLabel: 'En producción',
    role: 'Desarrollador Full-Stack',
    period: '2026',
    description: 'Delicias y licores: sitio de menú digital para un negocio gastronómico, pensado para transmitir un ambiente dinámico y acogedor.',
    problem: 'Los menús impresos o en PDF son incómodos de actualizar y no muestran bien los productos ni el ambiente de la marca.',
    features: [
      'Catálogo de productos por categoría',
      'Navegación pensada para celular',
      'Diseño con identidad visual propia',
      'Carga rápida en conexiones móviles',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Firebase'],
    liveUrl: 'https://pataboom-7171a.web.app/#menu',
    codeUrl: null,
    cover: {
      type: 'illustrated',
      tagline: 'Sabores que enamoran, ambiente que invita.',
    },
    colors: {
      bg: 'linear-gradient(160deg, #1c0e08 0%, #2a1207 50%, #150a05 100%)',
      pattern: 'radial-gradient(circle at 30% 30%, rgba(255,140,60,0.4), transparent 45%), radial-gradient(circle at 75% 70%, rgba(220,60,50,0.35), transparent 50%), radial-gradient(circle at 50% 100%, rgba(255,200,90,0.2), transparent 40%)',
      accent: '#ffcf8a',
      text: '#fff2e4',
      logo: 'radial-gradient(circle at 50% 50%, #ffcf8a 0 16%, #e0552f 16% 22%, transparent 22%), repeating-conic-gradient(from 8deg at 50% 50%, rgba(255,150,70,0.85) 0deg 10deg, transparent 10deg 45deg), linear-gradient(160deg, #1f0e07, #2e130a)',
      logoRadius: '50%',
    },
    illustration: `
      <g transform="translate(230,135)" opacity="0.9">
        <g stroke="#ffcf8a" stroke-width="2.5" stroke-linecap="round" opacity="0.55">
          <line x1="0" y1="-56" x2="0" y2="-96"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(30)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(60)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(90)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(120)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(150)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(180)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(210)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(240)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(270)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(300)"/>
          <line x1="0" y1="-56" x2="0" y2="-96" transform="rotate(330)"/>
        </g>
        <path d="M-52,-58 L52,-58 L14,26 L14,76 L38,76 L38,86 L-38,86 L-38,76 L-14,76 L-14,26 Z" fill="#150a05" stroke="#fff2e4" stroke-width="2" opacity="0.95"/>
        <path d="M-34,-34 L34,-34 L14,26 L-14,26 Z" fill="#e0552f" opacity="0.6" stroke="none"/>
        <circle cx="-86" cy="8" r="4" fill="#ffcf8a" opacity="0.5"/>
        <circle cx="98" cy="-16" r="3" fill="#ffcf8a" opacity="0.4"/>
        <circle cx="-62" cy="64" r="2.5" fill="#ffcf8a" opacity="0.35"/>
      </g>
    `,
  },
  {
    id: 'clinicore',
    name: 'CliniCore',
    category: 'Software de gestión clínica',
    typeKey: 'web',
    typeLabel: 'SaaS',
    status: 'live',
    statusLabel: 'En producción',
    role: 'Desarrollador Full-Stack',
    period: '2026',
    description: 'Portal de gestión para un consultorio quirúrgico privado: agenda, pacientes, cirugías, seguimientos, documentos y finanzas.',
    problem: 'Los consultorios quirúrgicos privados suelen manejar agenda, pacientes y documentos en papel o planillas sueltas, lo que genera errores y pérdida de tiempo.',
    features: [
      'Agenda de cirugías y seguimientos',
      'Ficha de pacientes y documentos clínicos',
      'Control financiero del consultorio',
      'Roles diferenciados para cirujana y secretaria',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Prisma', 'Supabase'],
    liveUrl: 'https://cirujana-software.vercel.app/',
    codeUrl: null,
    colors: {
      bg: 'linear-gradient(155deg, #0d1613 0%, #142420 55%, #0a1210 100%)',
      pattern: 'repeating-linear-gradient(0deg, rgba(210,225,215,0.05) 0px, rgba(210,225,215,0.05) 1px, transparent 1px, transparent 34px), repeating-linear-gradient(90deg, rgba(210,225,215,0.05) 0px, rgba(210,225,215,0.05) 1px, transparent 1px, transparent 34px), radial-gradient(circle at 75% 20%, rgba(160,210,190,0.18), transparent 55%)',
      accent: '#a9d6c4',
      text: '#e7f2ec',
      logo: 'linear-gradient(to right, transparent 41%, #a9d6c4 41%, #a9d6c4 59%, transparent 59%), linear-gradient(to bottom, transparent 41%, #a9d6c4 41%, #a9d6c4 59%, transparent 59%), linear-gradient(155deg, #10201b, #163028)',
      logoRadius: '10px',
    },
    illustration: `
      <polyline points="0,190 90,190 112,190 128,145 148,228 166,160 186,190 400,190" fill="none" stroke="#a9d6c4" stroke-width="1.5" opacity="0.5"/>
      <circle cx="128" cy="145" r="3" fill="#a9d6c4" opacity="0.85"/>
      <g transform="translate(300,88) rotate(12)" opacity="0.32">
        <path d="M-14,-46 H14 V-14 H46 V14 H14 V46 H-14 V14 H-46 V-14 H-14 Z" fill="none" stroke="#a9d6c4" stroke-width="1.5"/>
      </g>
    `,
  },
  {
    id: 'barberia',
    name: 'BarberIA',
    category: 'Panel administrativo',
    typeKey: 'admin',
    typeLabel: 'Panel administrativo',
    status: 'live',
    statusLabel: 'En producción',
    role: 'Desarrollador Full-Stack',
    period: '2026',
    description: 'Panel de administración para barberías: agenda inteligente, gestión de clientes y barberos, y recordatorios automáticos por WhatsApp.',
    problem: 'Las barberías suelen coordinar turnos y recordatorios manualmente por WhatsApp, lo que genera inasistencias y desorganización.',
    features: [
      'Agenda inteligente por barbero',
      'Gestión de clientes y equipo',
      'Recordatorios automáticos por WhatsApp',
      'Acceso exclusivo para dueños y administradores',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    liveUrl: 'https://barberia-admin-phabri.vercel.app/login',
    codeUrl: null,
    colors: {
      bg: 'linear-gradient(160deg, #14100a 0%, #201a10 55%, #0f0c08 100%)',
      pattern: 'repeating-linear-gradient(48deg, rgba(201,162,75,0.16) 0px, rgba(201,162,75,0.16) 10px, transparent 10px, transparent 44px), radial-gradient(circle at 25% 80%, rgba(201,162,75,0.14), transparent 50%)',
      accent: '#c9a24b',
      text: '#f2e8d8',
      logo: 'repeating-linear-gradient(48deg, #c9a24b 0 7px, transparent 7px 18px, rgba(236,231,223,0.75) 18px 25px, transparent 25px 36px), linear-gradient(160deg, #17120a, #241c10)',
      logoRadius: '999px',
    },
    illustration: `
      <g transform="translate(255,150) scale(4.6) translate(-13,-12)" fill="none" stroke="#ece7df" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" opacity="0.5">
        <circle cx="6" cy="6" r="3"/>
        <circle cx="6" cy="18" r="3"/>
        <line x1="20" y1="4" x2="8.12" y2="15.88"/>
        <line x1="14.47" y1="14.48" x2="20" y2="20"/>
        <line x1="8.12" y1="8.12" x2="12" y2="12"/>
      </g>
    `,
  },
];

const STACK_LIST = ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Prisma', 'PostgreSQL', 'Supabase', 'Auth.js', 'shadcn/ui'];
