# Portfolio — Salma Mourad · Data / IA

Site personnel présentant mes projets en data engineering, data science et data analysis.

**Site en ligne :** _lien à ajouter après le déploiement_

## Contenu

- **Projets** : Olist (pipeline ELT), PricePulse (recommandation de prix), Neuvera (analyse EEG), Wine Quality (étude statistique), avec liens vers le code GitHub et les dashboards Tableau Public
- **Compétences**, **parcours** (dont le stage EQUIHOS et son prolongement MedEquip) et **contact**
- Filtre des projets par volet : Data Engineering, Data Science / IA, Data Analysis

## Stack

React 19 · Vite · CSS · déploiement sur Vercel

## Lancer le projet en local

Prérequis : Node.js 20+.

```bash
cd frontend
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:5173.

## Structure

```
frontend/
├── public/              photo, CV (PDF), favicon
├── src/
│   ├── components/      un composant par section (Header, Hero, Pipeline, Projets…)
│   ├── data/projets.js  contenu des projets
│   ├── App.jsx          assemblage de la page
│   ├── App.css          mise en page
│   └── index.css        palette de couleurs (noir et turquoise) et polices
└── index.html
```

## Évolutions prévues

- API Node.js / Express + PostgreSQL pour servir les projets et enregistrer les messages du formulaire de contact
- Version anglaise du site
