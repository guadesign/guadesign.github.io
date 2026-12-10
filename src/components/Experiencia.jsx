import React from 'react'
import { experiencia, labels } from '../data/content'
import styles from './Experiencia.module.css'

export default function Experiencia({ lang }) {
  return (
    <section id="experiencia" className={styles.experiencia}>
      <div className="section-label">{labels.expLabel[lang]}</div>
      <h2 className={styles.h2}>{labels.expTitulo[lang]}</h2>

      <div className={styles.timeline}>
        {experiencia.map(exp => (
          <div key={exp.id} className={styles.block}>

            <div className={styles.textoCol}>
              <div className={styles.header}>
                <span className={styles.nombre}>{exp.nombre}</span>
                <span className={styles.periodo}>{exp.periodo[lang]}</span>
              </div>
              <span className={styles.rol}>{exp.rol[lang]}</span>
              <p className={styles.desc}>{exp.desc[lang]}</p>

              {exp.links && exp.links.length > 0 && (
                <div className={styles.links}>
                  <span className={styles.linksLabel}>{labels.expVerMas[lang]}</span>
                  {exp.links.map((l, i) => (
                    <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                      {l.label[lang]} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>

            {exp.posts && exp.posts.length > 0 && (
              <div className={styles.imagenesCol}>
                {exp.posts.map((post, index) =>
                  post.url ? (
                    <a key={index} href={post.url} target="_blank" rel="noopener noreferrer" className={`${styles.postWrapper} ${styles.postLink}`}>
                      <img src={post.img} alt={`${exp.nombre} — pieza ${index + 1}`} className={styles.postImg} />
                      <div className={styles.overlay}>
                        <div className={styles.instaBtn}>{labels.expVerPost[lang]}</div>
                      </div>
                    </a>
                  ) : (
                    <div key={index} className={styles.postWrapper}>
                      <img src={post.img} alt={`${exp.nombre} — pieza ${index + 1}`} className={styles.postImg} />
                    </div>
                  )
                )}
              </div>
            )}

          </div>
        ))}
      </div>
    </section>
  )
}
