import beautyou from '../assets/beautyou.png'
import emerge from '../assets/emerge.png'
import moon from '../assets/moon.png'
import warner from '../assets/warner.png'
import zodiane from '../assets/zodiane.png'

import flash1 from '../assets/flash-1.jpg'
import flash2 from '../assets/flash-2.jpg'
import flash3 from '../assets/flash-3.jpg'
import flash4 from '../assets/flash-4.jpg'

import pw1 from '../assets/pw-1.jpg'
import pw2 from '../assets/pw-2.jpg'
import pw3 from '../assets/pw-3.jpg'
import pw4 from '../assets/pw-4.png'

import unsta1 from '../assets/unsta-1.jpg'
import unsta2 from '../assets/unsta-2.jpg'

export const skills = {
  es: ['Identidad visual', 'Motion graphics', 'Diseño editorial', 'Redes sociales', 'After Effects', 'Photoshop', 'Illustrator', 'Figma', 'Premiere Pro', 'InDesign'],
  en: ['Visual identity', 'Motion graphics', 'Editorial design', 'Social media', 'After Effects', 'Photoshop', 'Illustrator', 'Figma', 'Premiere Pro', 'InDesign'],
}

export const proyectos = [
  {
    id: 1,
    titulo: 'Warner Music Group — Broadcast Pack',
    tag: { es: 'Motion Design', en: 'Motion Design' },
    desc: {
      es: 'Pack de gráficas animadas para broadcasting y redes sociales.',
      en: 'Animated graphics pack for broadcasting and social media.',
    },
    img: warner,
    url: 'https://www.behance.net/gallery/157765497/Warner-Music-Group-BROADCAST-PACK',
  },
  {
    id: 2,
    titulo: 'Emerge — Swiss Design Poster',
    tag: { es: 'Diseño Editorial', en: 'Editorial Design' },
    desc: {
      es: 'Exploración tipográfica con sistema de grilla suizo.',
      en: 'Typographic exploration using a Swiss grid system.',
    },
    img: emerge,
    url: 'https://www.behance.net/gallery/204110719/01-EMERGE-SWISS-DESIGN-FUNDAMENTALS',
  },
  {
    id: 3,
    titulo: 'Mission to the Moon — FUI',
    tag: { es: 'UI / Motion', en: 'UI / Motion' },
    desc: {
      es: 'Interfaz ficticia de usuario para una misión espacial.',
      en: 'Fictional user interface for a space mission.',
    },
    img: moon,
    url: 'https://www.behance.net/gallery/186560773/Mission-to-the-Moon-FUI-Design',
  },
  {
    id: 4,
    titulo: 'Beautyou — Identidad Visual',
    tag: { es: 'Identidad Visual', en: 'Visual Identity' },
    desc: {
      es: 'Desarrollo de marca completo para estudio de belleza.',
      en: 'Full brand development for a beauty studio.',
    },
    img: beautyou,
    url: 'https://www.behance.net/gallery/138887507/Beautyou-briefbycroca',
  },
  {
    id: 5,
    titulo: 'Zodiane Perfumes — Branding',
    tag: { es: 'Identidad Visual', en: 'Visual Identity' },
    desc: {
      es: 'Identidad de marca para perfumeria nicho. Desarrollo de nombre, logo y sistema visual.',
      en: 'Brand identity for a niche perfumery. Name, logo and full visual system development.',
    },
    img: zodiane,
    url: 'https://bradingzodianeguadi.myportfolio.com',
  },
]

export const labels = {
  navProyectos:   { es: 'Proyectos',   en: 'Projects' },
  navTrayectoria: { es: 'Trayectoria', en: 'Experience' },
  navSobre:       { es: 'Sobre mí',    en: 'About' },
  navContacto:    { es: 'Contacto',    en: 'Contact' },

  heroTag:   { es: 'Disponible para proyectos freelance, part time & full time', en: 'Available for freelance, part time & full time projects' },
  heroTitulo: { es: 'Licenciada en Diseño Multimedial', en: 'Bachelor in Multimedia Design' },
  heroCta1:  { es: 'Ver proyectos', en: 'View projects' },
  heroCta2:  { es: 'Hablemos', en: 'Get in touch' },

  sobreLabel: { es: '01 — Sobre mí', en: '01 — About me' },
  sobreBio: {
    es: [
      '¡Hola! Soy Guada, diseñadora multimedial.',
      'Me gusta darle forma a las ideas y encontrar la manera de que lo que queremos contar se entienda y tenga onda. Hoy trabajo en Grupo Prowork, entre catálogos, redes, campañas y web.',
      'Disfruto pensar una idea con otras personas, probar cómo llevarla al diseño y verla finalmente publicada. Busco que cada pieza tenga una intención y responda a lo que la marca necesita comunicar.',
    ],
    en: [
      "Hi! I'm Guada, a multimedia designer.",
      "I love giving shape to ideas and finding the way to make what we want to say clear and full of personality. Today I work at Grupo Prowork, across catalogs, social media, campaigns and web.",
      "I enjoy thinking through an idea with other people, figuring out how to bring it into design and finally seeing it published. I want every piece to have an intention and respond to what the brand needs to communicate.",
    ],
  },

  labelProyectos:  { es: '02 — Proyectos',      en: '02 — Projects' },
  tituloProyectos: { es: 'Trabajo seleccionado', en: 'Selected work' },
  verBehance:      { es: 'Ver en Behance',       en: 'View on Behance' },

  expLabel:   { es: '03 — Trayectoria',       en: '03 — Experience' },
  expTitulo:  { es: 'Experiencia profesional', en: 'Professional experience' },
  expVerPost: { es: 'Ver post', en: 'View post' },
  expVerMas:  { es: 'Mirá todo mi trabajo:', en: 'See all my work:' },

  contactoSub: { es: 'Estoy disponible para proyectos freelance, part time y full time.', en: 'Available for freelance, part time and full time projects.' },
  footer: { es: '2026 Guada Eguiazabal — Diseñadora Multimedial, Tucumán, Argentina', en: '2026 Guada Eguiazabal — Multimedia Designer, Tucuman, Argentina' },
}

export const experiencia = [
  {
    id: 1,
    periodo: { es: 'Ago 2025 — Presente', en: 'Aug 2025 — Present' },
    nombre: 'Grupo Prowork',
    rol: { es: 'Diseñadora gráfica', en: 'Graphic Designer' },
    desc: {
      es: 'Gestiono de forma autónoma el diseño y la comunicación visual de Grupo Prowork para Argentina y Chile. Trabajo en la evolución de la identidad visual, el manual de marca y las plantillas de comunicación, y desarrollo campañas de marketing B2B para lanzamientos, acciones comerciales y fechas clave. Planifico y diseño contenidos para Instagram y LinkedIn —publicaciones, historias, carruseles y reels—, además de producir videos y motion graphics. También diseño y maqueto catálogos, newsletters, fichas técnicas, presentaciones comerciales y materiales editoriales; desarrollo banners y recursos visuales para la web, imágenes de producto, fotomontajes y mockups con herramientas de diseño e IA. Creo materiales para el equipo comercial, como el Marketing Review con oportunidades de campaña, ferias y propuestas de comunicación, y redacto y adapto textos para piezas digitales y de venta.',
      en: 'I independently manage the design and visual communication of Grupo Prowork across Argentina and Chile. I contribute to the evolution of its visual identity, brand guidelines and communication templates, and develop B2B marketing campaigns for launches, sales initiatives and key dates. I plan and design content for Instagram and LinkedIn —posts, stories, carousels and reels— as well as video and motion graphics. I also design and lay out catalogs, newsletters, technical sheets, sales presentations and editorial materials; create website banners and visual assets, product imagery, photomontages and mockups using design and AI tools. I produce materials for the sales team, including a Marketing Review with campaign opportunities, trade fairs and communication proposals, and write and adapt copy for digital and sales materials.',
    },
    links: [
      { label: { es: 'Instagram de Prowork', en: 'Prowork on Instagram' }, url: 'https://www.instagram.com/prowork.merchandising/' },
      { label: { es: 'Banners en la web de Prowork', en: 'Banners on the Prowork website' }, url: 'https://argentina.grupoprowork.com/' },
    ],
    posts: [
      { img: pw1, url: 'https://www.instagram.com/prowork.merchandising/p/DRmd0p4CNnH/' },
      { img: pw2, url: 'https://www.instagram.com/p/DTsQUCnAXC8/' },
      { img: pw3, url: 'https://www.instagram.com/p/DV_Bm9ej54s/' },
      { img: pw4, url: 'https://www.instagram.com/p/DR7ERT6iCei/' },
    ],
  },
  {
    id: 2,
    periodo: { es: 'Sept 2024 — Ago 2025', en: 'Sept 2024 — Aug 2025' },
    nombre: 'Grupo Flash',
    rol: { es: 'Diseñadora multimedial', en: 'Multimedia Designer' },
    desc: {
      es: 'Desarrollé la identidad visual de Grupo Flash desde cero, incluyendo logotipo, sistema gráfico y aplicaciones institucionales. Produje contenido gráfico y audiovisual para Flash, Logísticas Especiales y Mis Envíos: motion graphics, videos, filmación y edición de reels, carruseles y piezas para redes sociales. Planifiqué los contenidos de Mis Envíos para Argentina y Bolivia y diseñé papelería corporativa, materiales impresos y folletería comercial para las tres marcas, con foco en Logísticas Especiales.',
      en: 'I developed Grupo Flash’s visual identity from scratch, including its logo, graphic system and institutional applications. I produced graphic and audiovisual content for Flash, Logísticas Especiales and Mis Envíos: motion graphics, videos, filming and editing reels, carousels and social media assets. I planned content for Mis Envíos in Argentina and Bolivia and designed corporate stationery, printed materials and commercial brochures for all three brands, with a focus on Logísticas Especiales.',
    },
    posts: [
      { img: flash1 },
      { img: flash2 },
      { img: flash3 },
      { img: flash4 },
    ],
  },
  {
    id: 3,
    periodo: { es: 'Jul 2022 — Oct 2023', en: 'Jul 2022 — Oct 2023' },
    nombre: 'Servicios CEO — UNSTA',
    rol: { es: 'Equipo de diseño', en: 'Design Team' },
    desc: {
      es: 'Produje contenido gráfico y multimedia para campañas de admisión y comunicación institucional, en colaboración con el equipo de diseño. Diseñé piezas para comunicación interna y externa y desarrollé spots, videos, animaciones y GIFs para distintos canales. Adapté contenidos a múltiples formatos y soportes, y trabajé en la producción simultánea de piezas para distintas campañas, sosteniendo la continuidad de la comunicación institucional y los plazos de entrega.',
      en: 'I produced graphic and multimedia content for admissions campaigns and institutional communications, collaborating with the design team. I designed internal and external communication assets and created spots, videos, animations and GIFs for different channels. I adapted content to multiple formats and media, working on several campaign deliverables simultaneously while maintaining consistent institutional communication and meeting deadlines.',
    },
    posts: [
      { img: unsta1, url: 'https://www.instagram.com/p/CgCsOeElajD/' },
      { img: unsta2, url: 'https://www.instagram.com/p/Cd5z-HXl-pq' },
    ],
  },
]
