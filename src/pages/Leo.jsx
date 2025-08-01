import React from 'react';
import styles from './Leo.module.css';
import { Link } from 'react-router-dom';
import leo from '../images/leo.jfif'; 


export default function Leo() {
  return (
    <div className={styles.container}>
              {/* Navegação */}
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li>
            <Link className={styles.navLink} to="/">SAGA</Link>
          </li>
          <li>
            <Link className={styles.navLink} to="/autor">AUTOR</Link>
          </li>
          <li>
            <Link className={styles.navLink} to="/publico-alvo">PÚBLICO ALVO</Link>
          </li>
          <li>
            <Link className={styles.navLink} to="/leo">LEO</Link>
          </li>
        </ul>
      </nav>

      <div className={styles.card}>
        <img
          src={leo}
          alt="Leonardo Albergoni Viana"
          className={styles.image}
        />
        <div className={styles.textContainer}>
          <h1 className={styles.name}>Leonardo Albergoni Viana</h1>
          <p className={styles.paragraph}>
            Systems Development Technician (ETEC 2023, SENAI 2025) e atual Padishah Empreiteiro na Bosch de Arrakis. 🚀
          </p>
          <p className={styles.paragraph}>
            Apaixonado por tecnologia, café forte e código limpo. No planeta Duna, ele seria o arquiteto de software responsável por otimizar os sistemas de irrigação da Fremen S.A. 👨‍💻🌵
          </p>
          <p className={styles.italicQuote}>
            “Quem controla o código, controla o universo.” – Leo, provavelmente citando Duna enquanto debugava.
          </p>
        </div>
      </div>
    </div>
  );
}
