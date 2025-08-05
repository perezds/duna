import React from 'react';
import styles from './Leo.module.css';
import { Link } from 'react-router-dom';
import leo from '../images/leo.jfif'; 
import Navbar from '../components/Navbar'; 


export default function Leo() {
  return (
    <div className={styles.container}>
      <Navbar />
      <div className={styles.card}>
        <img
          src={leo}
          alt="Leonardo Albergoni Viana"
          className={styles.image}
        />
        <div className={styles.textContainer}>
          <h1 className={styles.name}>Leonardo Albergoni Viana</h1>
          <p className={styles.paragraph}>
            Apprentice Developer at ETS (Engineering Technical School) within Bosch Campinas 
           Systems Development Technician | Etec - Escola Técnica Estadual de Hortolândia | 2023
            Systems Development Technician | SENAI - Escola e Faculdade de Tecnologia Senai Roberto Mange | 2025
          </p>
          <p className={styles.paragraph}>
            Ele é um profissional de tecnologia apaixonado por inovação e desenvolvimento de software, com formação técnica e experiência em diversas tecnologias. Ele tem a capacidade de criar soluções eficientes, trabalhar de forma colaborativa e se adaptar a novos desafios em ambientes dinâmicos. Ele busca continuamente aprimorar seus conhecimentos e se manter atualizado com as tendências do setor. Além de desenvolvimento, ele se interessa por arquitetura de software e melhores práticas de programação.
          </p>
          <p className={styles.italicQuote}>
            “Quem controla o código, controla o universo.” – Leo, provavelmente citando Duna enquanto debugava.
          </p>
        </div>
      </div>
    </div>
  );
}
