import React from 'react'
import styles from './CV.module.css'

const proworkLinks = {
  es: [
    { texto: 'Instagram de Prowork', url: 'https://www.instagram.com/prowork.merchandising/' },
    { texto: 'Banners en la web de Prowork', url: 'https://argentina.grupoprowork.com/' },
  ],
  en: [
    { texto: 'Prowork on Instagram', url: 'https://www.instagram.com/prowork.merchandising/' },
    { texto: 'Banners on the Prowork website', url: 'https://argentina.grupoprowork.com/' },
  ],
}

const cvData = {
  es: {
    subtitulo: 'Licenciada en Diseño Multimedial',
    contactoTitulo: 'contacto',
    items: [
      { icon: 'web', texto: 'guadesign.github.io', url: 'https://guadesign.github.io' },
      { icon: 'be', texto: 'behance.net/itsmeguadi', url: 'https://behance.net/itsmeguadi' },
      { icon: 'in', texto: 'linkedin.com/in/mgeguiazabal', url: 'https://www.linkedin.com/in/mgeguiazabal' },
      { icon: '@', texto: 'mguadalupeeguiazabal@gmail.com', url: 'mailto:mguadalupeeguiazabal@gmail.com' },
      { icon: 'tel', texto: '+54 381 445 7642', url: 'tel:+5493814457642' },
      { icon: 'loc', texto: 'San Miguel de Tucumán, Argentina', url: null },
    ],
    sobreTitulo: 'resumen profesional',
    sobreTexto: 'Soy diseñadora multimedial con más de 3 años de experiencia en identidad visual, contenido digital y motion graphics. Trabajé con público B2B2C, gestionando marcas en equipo y de forma autónoma. Uso Adobe Suite para asegurar consistencia visual, mantener una producción constante y crear contenido que capta audiencias.',
    formacionTitulo: 'formación',
    formacion: [
      { titulo: 'Licenciatura en Diseño Multimedial', lugar: 'Universidad del Norte Santo Tomás de Aquino (UNSTA) · Finalización 2023' },
    ],
    habilidadesTitulo: 'habilidades técnicas',
    habilidades: ['Illustrator', 'Photoshop', 'After Effects', 'InDesign', 'Premiere Pro', 'Canva', 'CapCut', 'Herramientas IA', 'Marketing'],
    idiomaTitulo: 'idiomas',
    idiomas: [{ lang: 'Inglés', nivel: 'C1' }, { lang: 'Español', nivel: 'nativo' }],
    expTitulo: 'experiencia profesional',
    verTrabajo: 'Mirá el trabajo:',
    experiencia: [
      {
        rol: 'Diseñadora Gráfica',
        empresa: 'Grupo Prowork',
        periodo: 'Ago 2025 — Actualidad',
        links: proworkLinks.es,
        items: [
          'Gestiono de forma autónoma el diseño y contenido de la marca en Argentina y Chile, tras la salida de la responsable del área.',
          'Sostengo un flujo constante de contenido (feed, historias, reels y mailing semanal), motion graphics, catálogos y fichas técnicas.',
          'Diseño el Marketing Review del equipo comercial: fechas clave, ferias y mensajes de contacto.',
          'Creo imágenes de producto y mockups con diseño e IA, diseño banners y propongo mejoras visuales para la web y sus recursos comerciales.',
          'Responsable de la evolución de la identidad visual de la marca.',
        ],
      },
      {
        rol: 'Diseñadora Gráfica',
        empresa: 'Grupo Flash',
        periodo: 'Sept 2024 — Ago 2025',
        items: [
          'Creé desde cero la identidad visual de Grupo Flash (logotipo, sistema visual y aplicaciones institucionales), sentando las bases de su comunicación corporativa.',
          'Estuve a cargo de todo el motion y video de las tres marcas del grupo (Flash, Logísticas Especiales y Mis Envíos), incluyendo filmación y edición de reels y carruseles.',
          'Diseñé la estrategia de contenido de Mis Envíos (Argentina y Bolivia) con cadencia mensual.',
          'Diseñé la papelería impresa de las tres marcas, con foco en folletería para Logísticas Especiales.',
        ],
      },
      {
        rol: 'Diseñadora Gráfica y Multimedial',
        empresa: 'Servicios CEO, UNSTA',
        periodo: 'Jun 2022 — Oct 2023',
        items: [
          'Produje junto con el equipo de diseño contenido multimedia (campañas de admisión, spots, GIFs y videos) que sostuvo la comunicación institucional de la universidad durante más de un año.',
          'Diseñé piezas gráficas para comunicación interna y externa, entregando en múltiples formatos sin frenar el ritmo de publicación de la institución.',
          'Sostuve alta producción de piezas bajo plazos ajustados, con entregas constantes en un entorno de alta demanda.',
        ],
      },
    ],
  },
  en: {
    subtitulo: 'Bachelor in Multimedia Design',
    contactoTitulo: 'contact',
    items: [
      { icon: 'web', texto: 'guadesign.github.io', url: 'https://guadesign.github.io' },
      { icon: 'be', texto: 'behance.net/itsmeguadi', url: 'https://behance.net/itsmeguadi' },
      { icon: 'in', texto: 'linkedin.com/in/mgeguiazabal', url: 'https://www.linkedin.com/in/mgeguiazabal' },
      { icon: '@', texto: 'mguadalupeeguiazabal@gmail.com', url: 'mailto:mguadalupeeguiazabal@gmail.com' },
      { icon: 'tel', texto: '+54 381 445 7642', url: 'tel:+5493814457642' },
      { icon: 'loc', texto: 'San Miguel de Tucumán, Argentina', url: null },
    ],
    sobreTitulo: 'professional summary',
    sobreTexto: "I'm a multimedia designer with 3+ years of experience in visual identity, digital content and motion graphics. I've worked with B2B2C audiences, managing brands both as part of a team and independently. I use the Adobe Suite to ensure visual consistency, keep production steady and create content that captures audiences.",
    formacionTitulo: 'education',
    formacion: [
      { titulo: "Bachelor's Degree in Multimedia Design", lugar: 'Universidad del Norte Santo Tomás de Aquino (UNSTA) · Graduated 2023' },
    ],
    habilidadesTitulo: 'technical skills',
    habilidades: ['Illustrator', 'Photoshop', 'After Effects', 'InDesign', 'Premiere Pro', 'Canva', 'CapCut', 'AI tools', 'Marketing'],
    idiomaTitulo: 'languages',
    idiomas: [{ lang: 'English', nivel: 'C1' }, { lang: 'Spanish', nivel: 'native' }],
    expTitulo: 'work experience',
    verTrabajo: 'See the work:',
    experiencia: [
      {
        rol: 'Graphic Designer',
        empresa: 'Grupo Prowork',
        periodo: 'Aug 2025 — Present',
        links: proworkLinks.en,
        items: [
          "I independently manage the brand's design and content for Argentina and Chile, following the departure of the area lead.",
          'I keep a steady flow of content (feed, stories, reels and a weekly newsletter), motion graphics, catalogs and product sheets.',
          "I design the sales team's Marketing Review: key dates, trade fairs and outreach messages.",
          'I create product images and mockups with design and AI tools, design website banners and propose visual improvements for the site and its sales resources.',
          "Responsible for evolving the brand's visual identity.",
        ],
      },
      {
        rol: 'Graphic Designer',
        empresa: 'Grupo Flash',
        periodo: 'Sept 2024 — Aug 2025',
        items: [
          "Created Grupo Flash's visual identity from scratch (logo, visual system and institutional applications), laying the foundations of its corporate communication.",
          "Handled all motion and video for the group's three brands (Flash, Logísticas Especiales and Mis Envíos), including shooting and editing reels and carousels.",
          'Designed the monthly content strategy for Mis Envíos (Argentina and Bolivia).',
          'Designed print stationery for all three brands, with a focus on brochures for Logísticas Especiales.',
        ],
      },
      {
        rol: 'Graphic & Multimedia Designer',
        empresa: 'Servicios CEO, UNSTA',
        periodo: 'Jun 2022 — Oct 2023',
        items: [
          "Produced multimedia content with the design team (admission campaigns, spots, GIFs and videos) that sustained the university's institutional communication for over a year.",
          'Designed graphic pieces for internal and external communication, delivering in multiple formats without slowing the institution’s publishing pace.',
          'Kept up high output under tight deadlines, delivering consistently in a high-demand environment.',
        ],
      },
    ],
  },
}

export default function CV({ lang }) {
  const d = cvData[lang]

  return (
    <div className={styles.cvPage}>
      <div className={styles.cvWrap}>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <h1 className={styles.nombre}>Guada<br />Eguiazabal</h1>
            <p className={styles.subtitulo}>{d.subtitulo}</p>
          </div>
          <div className={styles.star}>★</div>
        </div>

        <div className={styles.body}>

          <div className={styles.colLeft}>

            <div className={styles.bloque}>
              <h2 className={styles.secTitulo}>{d.contactoTitulo}</h2>
              <ul className={styles.contactList}>
                {d.items.map((item, i) => (
                  <li key={i}>
                    {item.url
                      ? <a href={item.url} target="_blank" rel="noreferrer">{item.texto}</a>
                      : <span>{item.texto}</span>
                    }
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.bloque}>
              <h2 className={styles.secTitulo}>{d.sobreTitulo}</h2>
              <p className={styles.sobreTexto}>{d.sobreTexto}</p>
            </div>

            <div className={styles.bloque}>
              <h2 className={styles.secTitulo}>{d.formacionTitulo}</h2>
              {d.formacion.map((f, i) => (
                <div key={i}>
                  <p className={styles.formTitulo}>{f.titulo}</p>
                  <p className={styles.formLugar}>{f.lugar}</p>
                </div>
              ))}
            </div>

            <div className={styles.bloque}>
              <h2 className={styles.secTitulo}>{d.habilidadesTitulo}</h2>
              <div className={styles.skillsGrid}>
                {d.habilidades.map((h, i) => (
                  <span key={i} className={styles.skillChip}>{h}</span>
                ))}
              </div>
            </div>

            <div className={styles.bloque}>
              <h2 className={styles.secTitulo}>{d.idiomaTitulo}</h2>
              {d.idiomas.map((id, i) => (
                <p key={i} className={styles.idioma}>
                  <strong>{id.lang}</strong> — {id.nivel}
                </p>
              ))}
            </div>

          </div>

          <div className={styles.colRight}>
            <h2 className={styles.secTitulo}>{d.expTitulo}</h2>
            {d.experiencia.map((exp, i) => (
              <div key={i} className={styles.expBloque}>
                <div className={styles.expHeader}>
                  <div>
                    <p className={styles.expRol}>{exp.rol}</p>
                    <p className={styles.expEmpresa}>{exp.empresa}</p>
                  </div>
                  <span className={styles.expPeriodo}>{exp.periodo}</span>
                </div>
                <ul className={styles.expItems}>
                  {exp.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
                {exp.links && (
                  <div className={styles.expLinks}>
                    <span className={styles.expLinksLabel}>{d.verTrabajo}</span>
                    {exp.links.map((l, j) => (
                      <a key={j} href={l.url} target="_blank" rel="noreferrer" className={styles.expLink}>
                        {l.texto} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
