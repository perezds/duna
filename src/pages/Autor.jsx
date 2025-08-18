import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Autor.module.css';
import frankImage from '../images/frankhebert.webp';
import conto1 from '../images/conto1.jfif';
import conto2 from '../images/conto2.jpg';
import conto3 from '../images/conto3.jpg';
import conto4 from '../images/conto4.jfif';
import Navbar from '../components/Navbar'; 

// ===== Lista de obras principais =====
const livros = [
  {
    id: 1,
    titulo: "The road to dune",
    capa: conto1,
    resumo: "The Road to Dune é uma coleção de obras de ficção científica e material relacionado dos escritores americanos Frank Herbert, Brian Herbert e Kevin J. Anderson. Um livro companheiro para os romances Dune, o livro foi lançado em setembro de 2005.",
  },
  {
    id: 2,
    titulo: "A matter of traces",
    capa: conto2,
    resumo: "'A Matter of Traces' é um conto de ficção científica do escritor americano Frank Herbert, apareceu pela primeira vez na revista Fantastic Universe em novembro de 1958 e mais tarde na coleção de contos de Herbert de 1985 Eye.",
  },
  {
    id: 3,
    titulo: "Medea: Harlan's World",
    capa: conto3,
    resumo: "Medea: Harlan's World é uma coletânea de contos de ficção científica de 1985, de diferentes autores, todos ambientados na mesma lua fictícia. Foi um experimento de construção colaborativa de mundos de ficção científica, com contribuições de Hal Clement, Frank Herbert e outros.",
  },
  {
    id: 4,
    titulo: "The Tactful Saboteur",
    capa: conto4,
    resumo: "'The Tactful Saboteur' é uma novela de ficção científica do escritor americano Frank Herbert, que apareceu pela primeira vez na revista Galaxy Science Fiction em outubro de 1964. É a segunda história do universo ConSentiency de Herbert, sendo a primeira 'A Matter of Traces.'",
  },
];

export default function Autor() {
  const [livroAtivo, setLivroAtivo] = useState(null);

  // abre modal
  const abrirModal = (livro) => setLivroAtivo(livro);

  // fecha modal
  const fecharModal = () => setLivroAtivo(null);

  return (
    <div className={styles.container}>
      {/* Navbar fixa */}
      <Navbar />

      {/* Cabeçalho com imagem e descrição do autor */}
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

      {/* Biografia */}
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

      {/* Lista de obras principais */}
      <section className={styles.livros}>
        <h2>Obras Principais</h2>
        <div className={styles.cardGrid}>
          {livros.map((livro) => (
            <motion.article
              key={livro.id}
              className={styles.card}
              whileHover={{ scale: 1.05 }}
              onClick={() => abrirModal(livro)}
            >
              <figure>
                <img 
                  src={livro.capa} 
                  alt={`Capa do livro ${livro.titulo}`} 
                  className={styles.cardImg} 
                />
                <figcaption>
                  <h3>{livro.titulo}</h3>
                </figcaption>
              </figure>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {livroAtivo && (
          <motion.aside
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={fecharModal}
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
          >
            <motion.div
              className={styles.modal}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={livroAtivo.capa} 
                alt={`Capa do livro ${livroAtivo.titulo}`} 
                className={styles.modalImg} 
              />
              <h2 id="modal-title">{livroAtivo.titulo}</h2>
              <p id="modal-desc">{livroAtivo.resumo}</p>
              <button onClick={fecharModal}>Fechar</button>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
