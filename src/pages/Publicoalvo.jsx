import React, { useState } from 'react';
import styles from './Publicoalvo.module.css';
import Navbar from '../components/Navbar';

export default function PublicoAlvo() {
  const [quizStep, setQuizStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: 'Você curte histórias complexas e cheias de intrigas políticas?',
      options: ['Sim, adoro!', 'Mais ou menos', 'Prefiro ação simples'],
      scores: [2, 1, 0],
    },
    {
      question: 'Você gosta de universos com ecossistemas próprios e muitos detalhes?',
      options: ['Sim, isso me fascina', 'Se for bem explicado, sim', 'Gosto de algo mais direto'],
      scores: [2, 1, 0],
    },
    {
      question: 'Você já gostou de obras como Star Wars ou The Witcher?',
      options: ['Sim, muito!', 'Já vi algo, gostei', 'Não é meu estilo'],
      scores: [2, 1, 0],
    },
  ];

  const handleOptionClick = (scoreToAdd) => {
    setScore(score + scoreToAdd);
    if (quizStep + 1 < questions.length) {
      setQuizStep(quizStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResultText = () => {
    if (score >= 5) return 'Você vai amar Duna! 🐛✨';
    if (score >= 3) return 'Você pode gostar sim, vale tentar! 🔍';
    return 'Talvez Duna não seja seu tipo, mas quem sabe você se surpreende? 🤔';
  };

  return (
    <main className={styles.container}>
      <Navbar />
      <article className={styles.card}>
        <h1 className={styles.title}>
          Para quem é <em>Duna</em>?
        </h1>

        <section className={styles.paragraphs}>
          <p>
            Estudantes curiosos por política, filosofia e ficção científica encontrarão em <em>Duna</em> um universo rico onde cada grão de areia conta uma história.
          </p>
          <p>
            Pensadores inquietos que gostam de refletir sobre poder, religião e ecologia vão mergulhar nas entrelinhas como se fosse a própria <em>Especiaria</em>.
          </p>
          <p>
            Gamers, nerds, cinéfilos e qualquer um que ama universos densos e bem construídos — tipo fãs de <em>Star Wars</em>, <em>The Witcher</em> e <em>Blade Runner</em> — vão se sentir em casa.
          </p>
          <p>
            Até professores e intelectuais que curtem uma literatura densa, cheia de camadas simbólicas, vão olhar pra esse livro e dizer: “Isso aqui é arte.”
          </p>
        </section>

        <figure className={styles.quoteWrapper}>
          <blockquote className={styles.blockquote}>
            "Ler Duna é como atravessar o deserto: exige atenção, coragem e sede por sabedoria."
          </blockquote>
          <figcaption className={styles.caption}>— Fã anônimo de Arrakis</figcaption>
        </figure>

        {/* Quiz Interativo */}
        <section className={styles.quiz} aria-label="Quiz sobre Duna">
          <h2 className={styles.quizTitle}>Será que Duna é pra você?</h2>
          {!showResult ? (
            <div className={styles.quizCard}>
              <fieldset>
                <legend className={styles.quizQuestion}>
                  {questions[quizStep].question}
                </legend>
                <div className={styles.quizOptions}>
                  {questions[quizStep].options.map((opt, idx) => (
                    <button
                      key={idx}
                      className={styles.quizButton}
                      onClick={() => handleOptionClick(questions[quizStep].scores[idx])}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          ) : (
            <div className={styles.quizResult} aria-live="polite">
              <p className={styles.resultText}>{getResultText()}</p>
              <button
                className={styles.resetButton}
                onClick={() => {
                  setQuizStep(0);
                  setScore(0);
                  setShowResult(false);
                }}
              >
                Refazer Quiz
              </button>
            </div>
          )}
        </section>
      </article>
    </main>
  );
}
