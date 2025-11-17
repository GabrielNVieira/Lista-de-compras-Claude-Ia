import React from 'react';
import styles from '../styles/ActionsBar.module.css';

interface ActionsBarProps {
  onClearCompleted: () => void;
  onClearAll: () => void;
}

export default function ActionsBar({ onClearCompleted, onClearAll }: ActionsBarProps) {
  return (
    <div className={styles.container}>
      <button className={styles.clearCompletedButton} onClick={onClearCompleted}>
        LIMPAR COMPRADOS
      </button>
      <button className={styles.clearAllButton} onClick={onClearAll}>
        LIMPAR TUDO
      </button>
    </div>
  );
}
