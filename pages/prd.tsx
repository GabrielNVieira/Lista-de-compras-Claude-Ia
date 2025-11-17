import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/PRD.module.css';

export default function PRD() {
  return (
    <>
      <Head>
        <title>PRD - Lista de Compras</title>
        <meta name="description" content="Product Requirements Document" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className={styles.main}>
        <div className={styles.container}>
          <Link href="/" className={styles.backLink}>
            ← Voltar para a lista
          </Link>

          <h1 className={styles.title}>PRD – Lista de Compras Simples</h1>

          <section className={styles.section}>
            <h2 className={styles.subtitle}>Visão Geral do Produto</h2>
            <p className={styles.text}>
              Uma aplicação web simples e intuitiva para gerenciar listas de compras,
              construída com Next.js. O objetivo é permitir que usuários criem, editem e
              organizem suas compras de forma rápida e eficiente.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.subtitle}>Objetivos do Produto</h2>
            <ul className={styles.list}>
              <li className={styles.listItem}>
                <strong>Primário:</strong> Permitir que usuários criem e gerenciem listas
                de compras de forma simples e intuitiva.
              </li>
              <li className={styles.listItem}>
                <strong>Secundário:</strong> Fornecer uma experiência responsiva que funcione
                bem em dispositivos móveis e desktop.
              </li>
              <li className={styles.listItem}>
                <strong>Terciário:</strong> Manter dados persistentes localmente no navegador
                do usuário.
              </li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
