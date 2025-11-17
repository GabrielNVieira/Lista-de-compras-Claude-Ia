# 🛒 Lista de Compras Neobrutalista

Uma aplicação web moderna de lista de compras com design **neobrutalista**, construída com Next.js, TypeScript e CSS Modules.

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação e Execução

1. **Navegue até a pasta do projeto:**
   ```bash
   cd shopping-list
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador:**
   ```
   http://localhost:3000
   ```

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria o build de produção
- `npm start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## 🎨 Características do Design

### Estilo Neobrutalista
- **Bordas grossas pretas** (4px-6px)
- **Cores chapadas e saturadas** sem gradientes
- **Sombras duras** sem blur (6px 6px 0 #000)
- **Zero bordas arredondadas** (border-radius: 0)
- **Tipografia pesada** (bold/extra-bold)
- **Layout em blocos retangulares grandes**

### Paleta de Cores
- 🟨 Amarelo (itens pendentes): `#FFE600`
- 🟩 Verde (itens comprados): `#00FF44`
- 🟥 Vermelho: `#FF3B30`
- 🟦 Azul: `#2979FF`
- ⬛ Preto: `#000000`
- ⬜ Branco (fundo): `#FFFFFF`

## ✨ Funcionalidades

### Página Principal (`/`)
- ✅ Adicionar itens à lista
- ✅ Duas seções separadas: **PENDENTES** (amarelo) e **COMPRADOS** (verde)
- ✅ Marcar itens como comprados (checkbox neobrutalista com ✓)
- ✅ Itens pendentes com fundo amarelo (#FFE600)
- ✅ Itens comprados com fundo verde (#00FF44)
- ✅ Editar texto dos itens
- ✅ Excluir itens individuais
- ✅ Limpar apenas itens comprados
- ✅ Limpar toda a lista
- ✅ Contador dinâmico (X/Y itens comprados)
- ✅ Persistência em localStorage
- ✅ Atalho: pressione Enter para adicionar item

### Página de Documentação (`/prd`)
- 📄 PRD (Product Requirements Document)
- 📝 Visão geral e objetivos do produto
- 🎯 Design minimalista com fundo escuro

## 📱 Responsividade

O layout é totalmente responsivo e se adapta a:
- 💻 Desktop (900px+)
- 📱 Tablet (768px - 900px)
- 📱 Mobile (até 768px)

## 🗂️ Estrutura do Projeto

```
shopping-list/
├── components/          # Componentes React
│   ├── Header.tsx
│   ├── AddItemForm.tsx
│   ├── ShoppingList.tsx
│   ├── ShoppingItem.tsx
│   └── ActionsBar.tsx
├── pages/              # Páginas Next.js
│   ├── index.tsx       # Página principal
│   ├── prd.tsx         # Página de PRD
│   ├── _app.tsx
│   └── _document.tsx
├── styles/             # Estilos CSS Modules
│   ├── globals.css
│   ├── Home.module.css
│   ├── Header.module.css
│   ├── AddItemForm.module.css
│   ├── ShoppingList.module.css
│   ├── ShoppingItem.module.css
│   ├── ActionsBar.module.css
│   └── PRD.module.css
├── hooks/              # Hooks customizados
│   └── useLocalStorage.ts
├── types/              # Tipos TypeScript
│   └── index.ts
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🔧 Tecnologias Utilizadas

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **CSS Modules** - Estilos isolados
- **React Hooks** - useState, useEffect
- **LocalStorage API** - Persistência de dados

## 📝 Detalhes de Implementação

### Persistência de Dados
Todos os itens da lista são salvos automaticamente no `localStorage` do navegador. Os dados persistem mesmo após recarregar a página.

### Componentes Principais

1. **Header** - Cabeçalho com título e contador
2. **AddItemForm** - Input e botão de adicionar
3. **ShoppingList** - Container da lista de itens
4. **ShoppingItem** - Cartão individual de cada item
5. **ActionsBar** - Botões de ações globais

### Hook Customizado
- `useLocalStorage` - Gerencia sincronização com localStorage

## 🎯 Requisitos Atendidos

- ✅ Design 100% neobrutalista
- ✅ Todas as funcionalidades implementadas
- ✅ Persistência em localStorage
- ✅ Responsivo (mobile + desktop)
- ✅ TypeScript com tipagens
- ✅ Código organizado e componentizado
- ✅ Página de PRD
- ✅ Pronto para rodar

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

---

**Desenvolvido com Next.js + TypeScript**
