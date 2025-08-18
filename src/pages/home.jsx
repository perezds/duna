import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import Navbar from '../components/Navbar';

// ===== Imagens dos Livros =====
import duna1 from '../images/duna1.jpg';
import duna2 from '../images/duna2.jpg';
import duna3 from '../images/duna3.jpg';
import duna4 from '../images/duna4.jpg';
import duna5 from '../images/duna5.jpg';
import duna6 from '../images/duna6.jpg';

// ===== Imagens dos Personagens =====
import paul from '../images/paul.webp';
import jessica from '../images/jessica.jpg';
import leto from '../images/leto.webp';
import chani from '../images/chani.jfif';

//  Componente Principal
export default function Home() {
  // ===== Dados dos Livros =====
  const livros = [
    { title: 'Duna (Livro 1)', desc: 'Uma mistura épica de aventura, ecologia e política...', img: duna1 },
    { title: 'Messias de Duna (Livro 2)', desc: 'Muad’Dib expande seu império com seu exército fremen...', img: duna2 },
    { title: 'Filhos de Duna (Livro 3)', desc: 'O trono dos Atreides é ameaçado por conspirações...', img: duna3 },
    { title: 'Imperador-Deus de Duna (Livro 4)', desc: 'Leto II se torna uma entidade quase divina...', img: duna4 },
    { title: 'Hereges de Duna (Livro 5)', desc: 'Sheeana surge como chave para o futuro de Rakis...', img: duna5 },
    { title: 'As Herdeiras de Duna (Livro 6)', desc: 'As Bene Gesserit enfrentam uma nova ameaça mortal...', img: duna6 },
  ];

  // ===== Dados dos Personagens (futuro uso) =====
  const personagens = [
    { nome: 'Paul Atreides', imagem: paul },
    { nome: 'Lady Jessica', imagem: jessica },
    { nome: 'Duque Leto', imagem: leto },
    { nome: 'Chani', imagem: chani },
  ];

  // ===== Quiz =====
  const perguntas = [
    'Você gosta de personagens estratégicos e visionários?',
    'Você se interessa por temas como política, ecologia e religião?',
    'Você curte histórias longas e cheias de detalhes?',
    'Você aprecia personagens femininas fortes e enigmáticas?',
  ];

  const respostas = [
    'Você provavelmente vai amar Duna!',
    'Você tem boas chances de curtir Duna.',
    'Talvez precise de paciência... mas pode valer a pena.',
    'Hmm... talvez não seja sua praia, mas tente mesmo assim!',
  ];

  // ===== Estados =====
  const [selectedLivro, setSelectedLivro] = useState(null);
  const [respostaQuiz, setRespostaQuiz] = useState('');
  const [respostasUsuario, setRespostasUsuario] = useState(Array(perguntas.length).fill(null));

  // ===== Handlers =====
  const handleResposta = (index, valor) => {
    const novasRespostas = [...respostasUsuario];
    novasRespostas[index] = valor;
    setRespostasUsuario(novasRespostas);
  };

  const calcularResultado = () => {
    const soma = respostasUsuario.reduce((acc, val) => acc + (val || 0), 0);
    const media = soma / perguntas.length;

    if (media >= 2.5) setRespostaQuiz(respostas[0]);
    else if (media >= 1.8) setRespostaQuiz(respostas[1]);
    else if (media >= 1) setRespostaQuiz(respostas[2]);
    else setRespostaQuiz(respostas[3]);
  };

  return (
    <div style={{ display: 'flex' }}>
      <Navbar />

      {/* Container Principal */}
      <main className={styles.container} style={{ marginLeft: '80px', width: '100%' }}>
        
        {/* Hero / Chamada inicial */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Bem-vindo ao Universo de Duna</h1>
            <p className={styles.heroSubtitle}>
              "Um mundo se constrói com ideias, poder... e especiarias."
            </p>
            <Link to="/autor" className={styles.heroButton}>Descubra mais</Link>
          </div>
        </section>

        {/* Carrossel de Livros */}
        <section className={styles.carouselSection}>
          <h2 className={styles.sectionTitle}>Explore os Livros</h2>
          <div className={styles.bookCarousel}>
            {livros.map((livro, index) => (
              <article
                key={index}
                className={styles.bookCard}
                onClick={() => setSelectedLivro(livro)}
              >
                <img src={livro.img} alt={livro.title} className={styles.bookThumb} />
                <p className={styles.bookTitle}>{livro.title}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Modal do Livro */}
        {selectedLivro && (
          <div className={styles.overlay} onClick={() => setSelectedLivro(null)}>
            <dialog open className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeButton} onClick={() => setSelectedLivro(null)}>×</button>
              <img src={selectedLivro.img} alt={selectedLivro.title} className={styles.modalImage} />
              <h3 className={styles.modalTitle}>{selectedLivro.title}</h3>
              <p className={styles.modalDesc}>{selectedLivro.desc}</p>
            </dialog>
          </div>
        )}

        {/* Por que ler */}
        <section className={styles.whyRead}>
          <h2 className={styles.whyReadTitle}>Por que ler Duna?</h2>
          <p className={styles.whyReadText}>
            A saga <strong>Duna</strong> é muito mais do que ficção científica. Ela reflete sobre política,
            religião, ecologia e destino. É uma jornada profunda que molda quem você é enquanto você a lê.
          </p>
        </section>

        {/* Quiz Interativo */}
        <section className={styles.quizSection}>
          <h2>Descubra se Duna é para você</h2>
          <p>Responda às perguntas abaixo com sinceridade:</p>

          <div className={styles.quizContainer}>
            {perguntas.map((pergunta, index) => (
              <div key={index} className={styles.quizPergunta}>
                <p>{pergunta}</p>
                <div className={styles.radioGroup}>
                  <label>
                    <input type="radio" name={`p${index}`} onChange={() => handleResposta(index, 3)} /> Sim!
                  </label>
                  <label>
                    <input type="radio" name={`p${index}`} onChange={() => handleResposta(index, 2)} /> Mais ou menos
                  </label>
                  <label>
                    <input type="radio" name={`p${index}`} onChange={() => handleResposta(index, 1)} /> Não muito
                  </label>
                  <label>
                    <input type="radio" name={`p${index}`} onChange={() => handleResposta(index, 0)} /> Nada a ver
                  </label>
                </div>
              </div>
            ))}
          </div>

          <button className={styles.heroButton} onClick={calcularResultado}>Ver Resultado</button>
          {respostaQuiz && (
            <div className={styles.quizResultado}>
              <h3>Resultado:</h3>
              <p>{respostaQuiz}</p>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <p>
            &copy; 2025 | Inspirado por Frank Herbert | <Link to="/leo">Leo</Link> |{' '}
            <Link to="/autor">Autor</Link> | <Link to="/publico-alvo">Público</Link>
          </p>
        </footer>
      </main>
    </div>
  );
}
