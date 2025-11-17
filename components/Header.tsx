import React from 'react';
import styles from '../styles/Header.module.css';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
}

export default function Header({ completedCount, totalCount }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>LISTA DE COMPRAS</h1>
      <p className={styles.subtitle}>
        {completedCount}/{totalCount} itens comprados
      </p>
    </header>
  );
}
