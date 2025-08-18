import React from 'react';
import styles from './Leo.module.css';
import leo from '../images/leo.jfif'; 
import Navbar from '../components/Navbar'; 
import { Link } from 'react-router-dom'; 

export default function Leo() {
  return (
    <main className={styles.container}>
      {/* Barra de navegação global */}
      <Navbar />

      {/* Seção principal de apresentação */}
      <article className={styles.card}>
        {/* Foto do Leo */}
        <figure className={styles.imageWrapper}>
          <img
            src={leo}
            alt="Foto de Leonardo Albergoni Viana"
            className={styles.image}
          />
          <figcaption className={styles.caption}>
            Leonardo Albergoni Viana
          </figcaption>
        </figure>

        {/* Texto descritivo */}
        <section className={styles.textContainer}>
          <h1 className={styles.name}>Leonardo Albergoni Viana</h1>

          <p className={styles.paragraph}>
            Apprentice Developer at ETS (Engineering Technical School) within Bosch Campinas. 
            <br />
            <strong>Formações:</strong>
            <br /> Systems Development Technician | Etec Hortolândia | 2023
            <br /> Systems Development Technician | SENAI Roberto Mange | 2025
          </p>

          <p className={styles.paragraph}>
            Profissional de tecnologia apaixonado por inovação e desenvolvimento de software, 
            com formação técnica e experiência em diversas tecnologias. 
            Capaz de criar soluções eficientes, trabalhar de forma colaborativa e 
            se adaptar a novos desafios em ambientes dinâmicos. 
            Busca constantemente se atualizar com as tendências do setor. 
            Além disso, tem interesse em arquitetura de software e boas práticas de programação.
          </p>

          <blockquote className={styles.quote}>
            “Quem controla o código, controla o universo.” 
            <span className={styles.cite}> – Leo (provavelmente citando Duna enquanto debugava)</span>
          </blockquote>
        </section>
      </article>
    </main>
  );
}
