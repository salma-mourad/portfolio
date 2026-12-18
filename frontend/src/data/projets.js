// Contenu repris des README des projets (dossier PyCharm_Project).
// Plus tard, ces données pourront venir de l'API Node.js (PostgreSQL).
const projets = [
  {
    id: 'olist',
    titre: 'Olist — Pipeline ELT & analyse e-commerce',
    contexte: 'Projet personnel · 2026',
    resume:
      "Pipeline de données de bout en bout sur ~100 000 commandes d'une marketplace brésilienne, de l'ingestion des CSV bruts jusqu'au dashboard.",
    volets: ['Data Engineering', 'Data Analysis'],
    points: [
      'Ingestion des CSV dans PostgreSQL (schéma raw), puis transformation SQL vers un modèle en étoile (schéma analytics).',
      'Contrôles qualité automatisés à chaque exécution : un contrôle bloquant en échec arrête le pipeline.',
      'Analyses SQL et dashboard interactif sur Tableau Public.',
    ],
    resultat:
      '13,2 M R$ de chiffre d’affaires analysés ; 8,1 % des commandes livrées en retard, notées 2,55/5 contre 4,21/5 à l’heure : le délai est le premier levier de satisfaction.',
    stack: ['Python', 'PostgreSQL', 'SQL', 'psycopg', 'Tableau'],
    github: 'https://github.com/salma-mourad/olist-elt-pipeline',
    tableau: 'https://public.tableau.com/app/profile/salma.mourad/viz/olist_dashboard_17957702368830/olist_dashboard',
  },
  {
    id: 'price-pulse',
    titre: 'PricePulse — Recommandation de prix de vente',
    contexte: 'Projet de Master, entièrement réimplémenté · 2025-2026',
    resume:
      "Un vendeur décrit son produit : l'outil analyse les annonces comparables de plusieurs marketplaces et recommande un prix, avec une explication chiffrée.",
    volets: ['Data Engineering', 'Data Science / IA', 'Data Analysis'],
    points: [
      'Collecte réelle sur Amazon, eBay et Walmart (Crawlbase), validation Pydantic, pipeline incrémental vers PostgreSQL avec historique des prix et suivi de dérive.',
      'Régression du prix (TF-IDF + Ridge) et agent LLM encadré par des garde-fous : il ne peut pas inventer un prix.',
      'API FastAPI, Docker Compose, plus de 200 tests et test de charge Locust ; dashboard Tableau Public.',
    ],
    resultat:
      '57 608 annonces réelles collectées (9,2 % rejetées par les contrôles qualité) ; régression R² = 0,69 contre 0,14 pour la référence ; eBay le moins cher pour 18 produits sur 25.',
    stack: ['Python', 'PostgreSQL', 'Pydantic', 'scikit-learn', 'FastAPI', 'Docker', 'Tableau'],
    github: 'https://github.com/salma-mourad/price-pulse',
    tableau: 'https://public.tableau.com/app/profile/salma.mourad/viz/PricePulse/Tableaudebord1',
  },
  {
    id: 'neuvera',
    titre: 'Neuvera — Analyse EEG assistée par l’IA',
    contexte: "Projet de fin d'études de licence, version reconstruite · 2025",
    resume:
      "Plateforme web : dépôt d'un enregistrement EEG, prétraitement, classification par deux modèles et rapport par patient.",
    volets: ['Data Science / IA', 'Data Engineering'],
    points: [
      'Prétraitement du signal avec MNE (filtre 1–45 Hz, découpage en époques), écrit une seule fois pour l’entraînement et l’application.',
      'Deux modèles : régression logistique sur 247 caractéristiques et CNN 1D sur le signal.',
      'Correction d’une fuite de données grâce à une validation croisée groupée par sujet ; application Flask + PostgreSQL (import, classification, rapport patient).',
    ],
    resultat: 'CNN 1D : 22 sujets sur 28 bien classés (76,3 % par époque), contre 14 sur 28 pour la référence.',
    stack: ['Python', 'MNE', 'scikit-learn', 'TensorFlow / Keras', 'Flask', 'PostgreSQL'],
    github: 'https://github.com/salma-mourad/Neuvera',
    tableau: '',
  },
  {
    id: 'wine-quality',
    titre: 'Wine Quality — Étude statistique',
    contexte: 'Projet de Master · 2025-2026',
    resume:
      'Quelles caractéristiques physico-chimiques expliquent la note de qualité d’un vin rouge ? Analyse de 1 599 vins portugais.',
    volets: ['Data Analysis', 'Data Science / IA'],
    points: [
      'Nettoyage des données (240 doublons supprimés), analyses univariée et bivariée.',
      'Analyse en composantes principales : cercle des corrélations et projection des vins.',
      'Dashboard interactif sur Tableau Public.',
    ],
    resultat:
      'L’alcool est la variable la plus liée à la qualité (r = 0,48) : 87 % des vins notés 7 ou 8 dépassent le degré médian.',
    stack: ['Python', 'pandas', 'Seaborn', 'SciPy', 'scikit-learn', 'Tableau'],
    github: 'https://github.com/salma-mourad/wine-quality-analysis',
    tableau: 'https://public.tableau.com/app/profile/salma.mourad/viz/wine_quality_dashboard/Dashboard',
  },
]

export default projets
