import React from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import AddItemForm from '../components/AddItemForm';
import ShoppingList from '../components/ShoppingList';
import ActionsBar from '../components/ActionsBar';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ShoppingItem } from '../types';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [items, setItems] = useLocalStorage<ShoppingItem[]>('shoppingList', []);

  const addItem = (text: string) => {
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setItems([...items, newItem]);
  };

  const toggleItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const editItem = (id: string, newText: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, text: newText } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setItems(items.filter((item) => !item.completed));
  };

  const clearAll = () => {
    setItems([]);
  };

  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;

  return (
    <>
      <Head>
        <title>Lista de Compras</title>
        <meta name="description" content="Lista de compras neobrutalista" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className={styles.main}>
        <div className={styles.container}>
          <Header completedCount={completedCount} totalCount={totalCount} />
          <AddItemForm onAddItem={addItem} />
          <ShoppingList
            items={items}
            onToggle={toggleItem}
            onEdit={editItem}
            onDelete={deleteItem}
          />
          <ActionsBar onClearCompleted={clearCompleted} onClearAll={clearAll} />
        </div>
      </main>
    </>
  );
}
