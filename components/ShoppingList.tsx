import React from 'react';
import ShoppingItem from './ShoppingItem';
import styles from '../styles/ShoppingList.module.css';
import { ShoppingItem as ShoppingItemType } from '../types';

interface ShoppingListProps {
  items: ShoppingItemType[];
  onToggle: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onDelete: (id: string) => void;
}

export default function ShoppingList({ items, onToggle, onEdit, onDelete }: ShoppingListProps) {
  const pendingItems = items.filter(item => !item.completed);
  const completedItems = items.filter(item => item.completed);

  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>PENDENTES</h2>
        <div className={styles.itemsList}>
          {pendingItems.length === 0 ? (
            <p className={styles.emptyMessage}>Nenhum item pendente</p>
          ) : (
            pendingItems.map((item) => (
              <ShoppingItem
                key={item.id}
                item={item}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>COMPRADOS</h2>
        <div className={styles.itemsList}>
          {completedItems.length === 0 ? (
            <p className={styles.emptyMessage}>Nenhum item comprado</p>
          ) : (
            completedItems.map((item) => (
              <ShoppingItem
                key={item.id}
                item={item}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
