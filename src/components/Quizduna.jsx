import React, { useState } from 'react';

const perguntas = [
  {
    pergunta: 'Como você costuma resolver problemas?',
    opcoes: [
      { texto: 'Com muita estratégia e planejamento', personagem: 'Paul Atreides' },
      { texto: 'Com força e determinação', personagem: 'Duncan Idaho' },
      { texto: 'Com sabedoria e calma', personagem: 'Reverenda Madre' },
      { texto: 'Com paixão e coragem', personagem: 'Chani' },
    ],
  },
  {
    pergunta: 'Qual seu maior valor?',
    opcoes: [
      { texto: 'Liderança e visão', personagem: 'Paul Atreides' },
      { texto: 'Lealdade e coragem', personagem: 'Duncan Idaho' },
      { texto: 'Conhecimento e tradição', personagem: 'Reverenda Madre' },
      { texto: 'Amor e conexão com a natureza', personagem: 'Chani' },
    ],
  },
  {
    pergunta: 'Você prefere trabalhar em grupo ou sozinho?',
    opcoes: [
      { texto: 'Em grupo, para liderar e inspirar', personagem: 'Paul Atreides' },
      { texto: 'Sozinho, focado na missão', personagem: 'Duncan Idaho' },
      { texto: 'Em grupo, mas como conselheiro', personagem: 'Reverenda Madre' },
      { texto: 'Em grupo, cuidando da comunidade', personagem: 'Chani' },
    ],
  },
];

export default function QuizDuna() {
  const [respostas, setRespostas] = useState(Array(perguntas.length).fill(null));
  const [resultado, setResultado] = useState(null);

  function selecionarResposta(indexPergunta, personagem) {
    const novasRespostas = [...respostas];
    novasRespostas[indexPergunta] = personagem;
    setRespostas(novasRespostas);
  }

  function calcularResultado() {
    // Contar quantas vezes cada personagem foi escolhido
    const contagem = {};
    respostas.forEach((p) => {
      if (p) contagem[p] = (contagem[p] || 0) + 1;
    });

    // Encontrar personagem com maior contagem
    let maiorPersonagem = null;
    let maiorPontos = 0;
    for (const personagem in contagem) {
      if (contagem[personagem] > maiorPontos) {
        maiorPontos = contagem[personagem];
        maiorPersonagem = personagem;
      }
    }
    setResultado(maiorPersonagem);
  }

  function reiniciarQuiz() {
    setRespostas(Array(perguntas.length).fill(null));
    setResultado(null);
  }

  return (
    <section className={styles.quizSection} style={{ marginTop: '2rem' }}>
      <h2 className={styles.sectionTitle}>Com qual personagem de Duna você mais se parece?</h2>

      {!resultado ? (
        <>
          {perguntas.map((q, i) => (
            <div key={i} className={styles.quizQuestion} style={{ marginBottom: '1.5rem' }}>
              <h3>{q.pergunta}</h3>
              <div>
                {q.opcoes.map(({ texto, personagem }) => (
                  <label key={personagem} style={{ display: 'block', cursor: 'pointer', marginTop: '0.5rem' }}>
                    <input
                      type="radio"
                      name={`pergunta-${i}`}
                      value={personagem}
                      checked={respostas[i] === personagem}
                      onChange={() => selecionarResposta(i, personagem)}
                      style={{ marginRight: '0.5rem' }}
                    />
                    {texto}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button
            className={styles.heroButton}
            onClick={calcularResultado}
            disabled={respostas.includes(null)}
          >
            Ver resultado
          </button>
        </>
      ) : (
        <div className={styles.quizResultado} style={{ marginTop: '1rem' }}>
          <h3>Seu personagem é: {resultado}!</h3>
          <p>
            {resultado === 'Paul Atreides' && 'Você é visionário e líder, sempre pensando no futuro.'}
            {resultado === 'Duncan Idaho' && 'Você é leal e corajoso, sempre disposto a proteger seus amigos.'}
            {resultado === 'Reverenda Madre' && 'Você é sábio e estratégico, valorizando conhecimento e tradição.'}
            {resultado === 'Chani' && 'Você é apaixonado pela vida e conectado à natureza e comunidade.'}
          </p>
          <button className={styles.heroButton} onClick={reiniciarQuiz}>Refazer quiz</button>
        </div>
      )}
    </section>
  );
}
