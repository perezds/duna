import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Autor.module.css';
import frankImage from '../images/frankhebert.webp';
import conto1 from '../images/conto1.jfif';
import conto2 from '../images/conto2.jpg';
import conto3 from '../images/conto3.jpg';
import conto4 from '../images/conto4.jfif';
import Navbar from '../components/Navbar'; 

const livros = [
  {
    id: 1,
    titulo: "Duna",
    capa: conto1,
    resumo: "Publicado em 1965, Duna é a obra-prima de Frank Herbert. No planeta desértico Arrakis, Paul Atreides emerge como o Kwisatz Haderach em meio a conspirações, política, ecologia e religião. Uma epopeia complexa e fascinante.",
  },
  {
    id: 2,
    titulo: "O Messias de Duna",
    capa: conto2,
    resumo: "Sequência direta de Duna, mostra Paul como Imperador, enfrentando dilemas morais e proféticos. A crítica ao messianismo e às consequências do poder absoluto tornam esse livro filosófico e intenso.",
  },
  {
    id: 3,
    titulo: "Os Filhos de Duna",
    capa: conto3,
    resumo: "Os gêmeos Leto II e Ghanima, filhos de Paul, são o foco desta trama política e profética. A mutação física e filosófica de Leto II define o rumo da saga para os próximos milênios.",
  },
  {
    id: 4,
    titulo: "O Imperador-Deus de Duna",
    capa: conto4,
    resumo: "Milhares de anos se passaram e Leto II se tornou uma entidade híbrida homem-verme. Com poderes divinos, ele impõe um regime tirânico para garantir a sobrevivência da humanidade.",
  },
];

export default function Autor() {
  const [livroAtivo, setLivroAtivo] = useState(null);

  const abrirModal = (livro) => setLivroAtivo(livro);
  const fecharModal = () => setLivroAtivo(null);

  return (
    <div className={styles.container}>
      <Navbar />
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={styles.header}
      >
        <img src={frankImage} alt="Frank Herbert" className={styles.frankImg} />
        <div>
          <h1>Frank Herbert</h1>
          <p>
            Autor de <strong>Duna</strong>, Frank Herbert (1920–1986) foi um visionário da ficção científica.
            Suas obras misturam política, ecologia, religião e filosofia, criando um universo denso e eterno.
          </p>
          <blockquote>“O medo é o assassino da mente.”</blockquote>
        </div>
      </motion.header>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={styles.bio}
      >
        <p>
          Nascido em Tacoma, Washington, Herbert foi jornalista, fotógrafo, professor e, acima de tudo, um pensador. 
          Em 1965, revolucionou a literatura com <em>Duna</em>, explorando o impacto do ambiente sobre a sociedade humana e os riscos do messianismo.
        </p>
        <p>
          Sua escrita influenciou gerações de autores e cineastas — de George Lucas a Denis Villeneuve. 
          A saga Duna segue como um marco literário e filosófico, com temas que ressoam no mundo moderno.
        </p>
      </motion.section>

      <section className={styles.livros}>
        <h2>Obras Principais</h2>
        <div className={styles.cardGrid}>
          {livros.map((livro) => (
            <motion.div
              key={livro.id}
              className={styles.card}
              whileHover={{ scale: 1.05 }}
              onClick={() => abrirModal(livro)}
            >
              <img src={livro.capa} alt={livro.titulo} className={styles.cardImg} />
              <h3>{livro.titulo}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {livroAtivo && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={fecharModal}
          >
            <motion.div
              className={styles.modal}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={livroAtivo.capa} alt={livroAtivo.titulo} className={styles.modalImg} />
              <h2>{livroAtivo.titulo}</h2>
              <p>{livroAtivo.resumo}</p>
              <button onClick={fecharModal}>Fechar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
