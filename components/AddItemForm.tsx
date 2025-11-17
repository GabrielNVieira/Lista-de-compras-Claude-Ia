import React, { useState, FormEvent, KeyboardEvent } from 'react';
import styles from '../styles/AddItemForm.module.css';

interface AddItemFormProps {
  onAddItem: (text: string) => void;
}

export default function AddItemForm({ onAddItem }: AddItemFormProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddItem(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      onAddItem(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        className={styles.input}
        placeholder="Adicione um item…"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button
        className={styles.addButton}
        onClick={handleSubmit}
        type="button"
      >
        <span className={styles.plusSign}>+</span>
        <span className={styles.addText}>ADD</span>
      </button>
    </div>
  );
}
