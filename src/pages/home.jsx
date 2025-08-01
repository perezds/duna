import { Link } from 'react-router-dom';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

import duna1 from '../images/duna1.jpg';
import duna2 from '../images/duna2.jpg';
import duna3 from '../images/duna3.jpg';
import duna4 from '../images/duna4.jpg';
import duna5 from '../images/duna5.jpg';
import duna6 from '../images/duna6.jpg';

import styles from './Home.module.css';
import Navbar from '../components/Navbar'; // <- Importação da barra lateral

export default function Home() {
  const livros = [
    { title: 'Duna (Livro 1)', desc: 'Uma mistura épica de aventura, ecologia e política...', img: duna1 },
    { title: 'Messias de Duna (Livro 2)', desc: 'Muad’Dib expande seu império com seu exército fremen...', img: duna2 },
    { title: 'Filhos de Duna (Livro 3)', desc: 'O trono dos Atreides é ameaçado por conspirações...', img: duna3 },
    { title: 'Imperador-Deus de Duna (Livro 4)', desc: 'Leto II se torna uma entidade quase divina...', img: duna4 },
    { title: 'Hereges de Duna (Livro 5)', desc: 'Sheeana surge como chave para o futuro de Rakis...', img: duna5 },
    { title: 'As Herdeiras de Duna (Livro 6)', desc: 'As Bene Gesserit enfrentam uma nova ameaça mortal...', img: duna6 },
  ];

  return (
    <div style={{ display: 'flex' }}>
      <Navbar />
      <div className={styles.container} style={{ marginLeft: '80px', width: '100%' }}>
        {/* Hero section */}
        <section className={styles.hero}>
          <div className={styles.overlay}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>Bem-vindo ao Universo de Duna</h1>
              <p className={styles.heroSubtitle}>
                "Um mundo se constrói com ideias, poder... e especiarias."
              </p>
              <Link to="/autor" className={styles.heroButton}>Descubra mais</Link>
            </div>
          </div>
        </section>

        {/* Carrossel */}
        <section className={styles.carouselSection}>
          <Carousel showThumbs={false} infiniteLoop autoPlay interval={6000} showStatus={false}>
            {livros.map((livro, i) => (
              <div key={i} className={styles.carouselItem}>
                <img src={livro.img} alt={livro.title} className={styles.bookImage} />
                <div className={styles.textContent}>
                  <h2 className={styles.bookTitle}>{livro.title}</h2>
                  <p className={styles.bookDesc}>{livro.desc}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </section>

        {/* Por que ler */}
        <section className={styles.whyRead}>
          <h2 className={styles.whyReadTitle}>Por que ler Duna?</h2>
          <p className={styles.whyReadText}>
            A saga <strong>Duna</strong> é muito mais do que ficção científica. Ela reflete sobre política,
            religião, ecologia e destino. É uma jornada profunda que molda quem você é enquanto você a lê.
          </p>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <p>
            &copy; 2025 | Inspirado por Frank Herbert | <Link to="/leo">Leo</Link> |{' '}
            <Link to="/autor">Autor</Link> | <Link to="/publico-alvo">Público</Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
