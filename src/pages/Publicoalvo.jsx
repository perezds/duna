import React from 'react';
import styles from './PublicoAlvo.module.css';
import { Link } from 'react-router-dom';


export default function PublicoAlvo() {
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
        <h1 className={styles.title}>Para quem é <em>Duna</em>?</h1>
        <p className={styles.paragraph}>
          Estudantes curiosos por política, filosofia e ficção científica encontrarão em <em>Duna</em> um universo rico onde cada grão de areia conta uma história.
        </p>
        <p className={styles.paragraph}>
          Pensadores inquietos que gostam de refletir sobre poder, religião e ecologia vão mergulhar nas entrelinhas como se fosse a própria <em>Especiaria</em>.
        </p>
        <p className={styles.paragraph}>
          Gamers, nerds, cinéfilos e qualquer um que ama universos densos e bem construídos — tipo fãs de <em>Star Wars</em>, <em>The Witcher</em> e <em>Blade Runner</em> — vão se sentir em casa.
        </p>
        <p className={styles.paragraph}>
          Até professores e intelectuais que curtem uma literatura densa, cheia de camadas simbólicas, vão olhar pra esse livro e dizer: “Isso aqui é arte.”
        </p>
        <blockquote className={styles.blockquote}>
          "Ler Duna é como atravessar o deserto: exige atenção, coragem e sede por sabedoria."
        </blockquote>
      </div>
    </div>
  );
}
