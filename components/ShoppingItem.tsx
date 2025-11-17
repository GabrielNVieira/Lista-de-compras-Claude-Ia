import React, { useState } from 'react';
import styles from '../styles/ShoppingItem.module.css';
import { ShoppingItem as ShoppingItemType } from '../types';

interface ShoppingItemProps {
  item: ShoppingItemType;
  onToggle: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onDelete: (id: string) => void;
}

export default function ShoppingItem({ item, onToggle, onEdit, onDelete }: ShoppingItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(item.text);
  };

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(item.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(item.text);
    }
  };

  const cardClassName = item.completed
    ? `${styles.itemCard} ${styles.completedCard}`
    : styles.itemCard;

  return (
    <div className={cardClassName}>
      <div className={styles.leftSection}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={item.completed}
          onChange={() => onToggle(item.id)}
        />
        {isEditing ? (
          <input
            type="text"
            className={styles.editInput}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleSave}
            autoFocus
          />
        ) : (
          <span className={styles.itemText}>{item.text}</span>
        )}
      </div>
      <div className={styles.buttonGroup}>
        <button className={styles.editButton} onClick={handleEdit}>
          ✏️
        </button>
        <button className={styles.deleteButton} onClick={() => onDelete(item.id)}>
          🗑
        </button>
      </div>
    </div>
  );
}
