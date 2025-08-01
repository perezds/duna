import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaUser, FaFeatherAlt, FaBullseye, FaBookOpen } from 'react-icons/fa';
import styles from './Navbar.module.css';


export default function Navbar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>D</div>
      <nav className={styles.nav}>
        <NavLink to="/autor" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
          <FaUser className={styles.icon} />
          <span>Pessoa</span>
        </NavLink>
        <NavLink to="/autor" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
          <FaFeatherAlt className={styles.icon} />
          <span>Autor</span>
        </NavLink>
        <NavLink to="/publico-alvo" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
          <FaBullseye className={styles.icon} />
          <span>Público</span>
        </NavLink>
        <NavLink to="/" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
          <FaBookOpen className={styles.icon} />
          <span>Saga</span>
        </NavLink>
      </nav>
    </aside>
  );
}
