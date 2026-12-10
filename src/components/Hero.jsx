import React from 'react'
import { labels } from '../data/content'
import styles from './Hero.module.css'

const STAR = '50,4 61,36 96,36 68,57 79,92 50,71 21,92 32,57 4,36 39,36'

// Estrellas distribuidas: posición (%), tamaño (px), color, rotación y retardo de animación
const estrellas = [
  { top: 14, left: 8,  size: 64, color: 'var(--lime)', rot: -12, delay: 0 },
  { top: 22, left: 84, size: 92, color: 'var(--pink)', rot: 10,  delay: 1.2 },
  { top: 70, left: 12, size: 84, color: 'var(--sky)',  rot: 18,  delay: 0.6 },
  { top: 78, left: 80, size: 58, color: 'var(--lime)', rot: -20, delay: 1.8 },
  { top: 16, left: 40, size: 30, color: 'var(--sky)',  rot: 0,   delay: 2.4 },
  { top: 44, left: 4,  size: 28, color: 'var(--pink)', rot: 25,  delay: 0.9 },
  { top: 48, left: 93, size: 34, color: 'var(--sky)',  rot: -8,  delay: 1.5 },
  { top: 88, left: 44, size: 38, color: 'var(--pink)', rot: 12,  delay: 0.3 },
  { top: 34, left: 24, size: 18, color: 'var(--dark)', rot: 0,   delay: 2 },
  { top: 30, left: 72, size: 20, color: 'var(--dark)', rot: 15,  delay: 0.4 },
  { top: 62, left: 70, size: 16, color: 'var(--dark)', rot: -10, delay: 1.1 },
  { top: 84, left: 26, size: 14, color: 'var(--dark)', rot: 30,  delay: 2.6 },
]

export default function Hero({ lang }) {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.estrellas} aria-hidden="true">
        {estrellas.map((e, i) => (
          <svg
            key={i}
            className={styles.estrella}
            viewBox="0 0 100 100"
            style={{
              top: `${e.top}%`,
              left: `${e.left}%`,
              width: e.size,
              height: e.size,
              '--rot': `${e.rot}deg`,
              animationDelay: `${e.delay}s`,
            }}
          >
            <polygon points={STAR} fill={e.color} stroke="var(--dark)" strokeWidth={e.color === 'var(--dark)' ? 0 : 3} strokeLinejoin="round" />
          </svg>
        ))}
      </div>

      <div className={styles.centro}>
        <div className={styles.tag}>{labels.heroTag[lang]}</div>
        <h1 className={styles.h1}>
          Guada<br />
          <span>Eguiazabal</span>
        </h1>
        <p className={styles.titulo}>{labels.heroTitulo[lang]}</p>
        <div className={styles.btns}>
          <a href="#proyectos" className="btn btn-primary">{labels.heroCta1[lang]}</a>
          <a href="#contacto" className="btn btn-secondary">{labels.heroCta2[lang]}</a>
        </div>
      </div>
    </section>
  )
}
