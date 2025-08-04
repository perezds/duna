import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Carrossel.css';

// Exemplo de livros
const livros = [
  {
    id: 1,
    titulo: 'Duna',
    imagem: 'https://upload.wikimedia.org/wikipedia/pt/5/51/Dune_Chronicles.jpg',
    descricao: 'O primeiro livro da saga Duna apresenta o planeta Arrakis e a luta pelo controle da especiaria.',
    quiz: {
      pergunta: 'Qual é o nome do planeta desértico em Duna?',
      opcoes: ['Caladan', 'Arrakis', 'Tatooine', 'Krypton'],
      respostaCorreta: 'Arrakis'
    }
  },
  {
    id: 2,
    titulo: 'Messias de Duna',
    imagem: 'https://upload.wikimedia.org/wikipedia/pt/b/b6/Messias_de_Duna.jpg',
    descricao: 'Continuação da história de Paul Atreides como imperador e os desafios de seu governo.',
    quiz: {
      pergunta: 'Quem é o protagonista em Messias de Duna?',
      opcoes: ['Leto II', 'Paul Atreides', 'Barão Harkonnen', 'Duncan Idaho'],
      respostaCorreta: 'Paul Atreides'
    }
  },
  // Adicione mais livros aqui se desejar
];

export default function Carrossel() {
  const [livroSelecionado, setLivroSelecionado] = useState(null);
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);
  const [respostaCerta, setRespostaCerta] = useState(null);

  const abrirModal = (livro) => {
    setLivroSelecionado(livro);
    setRespostaSelecionada(null);
    setRespostaCerta(null);
  };

  const fecharModal = () => {
    setLivroSelecionado(null);
  };

  const verificarResposta = () => {
    if (!livroSelecionado || !respostaSelecionada) return;
    const correta = livroSelecionado.quiz.respostaCorreta;
    setRespostaCerta(respostaSelecionada === correta);
  };

  return (
    <div className="carrossel-container">
      <h2 className="carrossel-titulo">Explore os Livros</h2>
      <div className="carrossel">
        {livros.map((livro) => (
          <div
            key={livro.id}
            className="livro-card"
            onClick={() => abrirModal(livro)}
          >
            <img src={livro.imagem} alt={livro.titulo} className="livro-imagem" />
            <p className="livro-titulo">{livro.titulo}</p>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {livroSelecionado && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-conteudo"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <img
                src={livroSelecionado.imagem}
                alt={livroSelecionado.titulo}
                className="modal-imagem"
              />
              <h2>{livroSelecionado.titulo}</h2>
              <p>{livroSelecionado.descricao}</p>

              <div className="quiz-section">
                <p><strong>Quiz:</strong> {livroSelecionado.quiz.pergunta}</p>
                {livroSelecionado.quiz.opcoes.map((opcao, idx) => (
                  <div key={idx}>
                    <label>
                      <input
                        type="radio"
                        name="quiz"
                        value={opcao}
                        checked={respostaSelecionada === opcao}
                        onChange={() => setRespostaSelecionada(opcao)}
                      />{' '}
                      {opcao}
                    </label>
                  </div>
                ))}
                <button className="quiz-btn" onClick={verificarResposta}>
                  Verificar resposta
                </button>
                {respostaCerta !== null && (
                  <p style={{ marginTop: '1rem', fontWeight: 'bold', color: respostaCerta ? 'green' : 'red' }}>
                    {respostaCerta ? 'Correto! ' : 'Incorreto. '}
                  </p>
                )}
              </div>

              <button className="fechar-btn" onClick={fecharModal}>Fechar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
