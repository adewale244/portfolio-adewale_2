// ===== Contenu du site : modifie ces données pour tout mettre à jour =====

const SKILL_CATEGORIES = [
  {
    name: "Langages",
    skills: [
      { label: "HTML / CSS", level: 90 },
      { label: "PHP", level: 85 },
      { label: "JavaScript", level: 75 },
      { label: "Java", level: 65 },
      { label: "Python", level: 55 },
      { label: "Dart", level: 60 },
    ]
  },
  {
    name: "Frameworks & Architecture",
    skills: [
      { label: "MVC (PHP from scratch)", level: 80 },
      { label: "Flutter", level: 65 },
    ]
  },
  {
    name: "Bases de données",
    skills: [
      { label: "MySQL", level: 80 },
      { label: "PostgreSQL", level: 60 },
      { label: "SQLite", level: 55 },
    ]
  },
  {
    name: "Réseaux & Outils",
    skills: [
      { label: "IPv4 / Subnetting / LAN", level: 70 },
      { label: "Git / GitHub", level: 70 },
      { label: "Cisco Packet Tracer", level: 65 },
    ]
  },
  {
    name: "Systèmes & Bureautique",
    skills: [
      { label: "Windows / Linux", level: 75 },
      { label: "Android", level: 70 },
      { label: "Suite Office / LibreOffice", level: 80 },
    ]
  }
];

const QUESTS = [
  {
    title: "GéMoires",
    tag: "Application Web MVC",
    status: "Déployée",
    period: "2024 – 2025",
    role: "Développeur principal",
    tools: "PHP · MySQL · CSS · GitHub",
    desc: "Application de gestion des mémoires académiques, déployée en ligne. Architecture MVC construite from scratch, CRUD complet, gestion des rôles et interface responsive avec partials réutilisables."
  },
  {
    title: "GestionEvaluation",
    tag: "Application de bureau",
    status: "Terminée",
    period: "2025",
    role: "Développeur",
    tools: "Java · PostgreSQL",
    desc: "App multiplateforme de gestion des évaluations : calcul de notes, génération de bulletins et d'appréciations, passage en classe supérieure, navigation et formulaires dynamiques."
  },
  {
    title: "Maclasse_sil2",
    tag: "Application Mobile",
    status: "Terminée",
    period: "2025",
    role: "Développeur",
    tools: "Flutter · Dart · GitHub",
    desc: "App mobile multiplateforme de gestion de cours, avec navigation dynamique et gestion d'état via StatefulWidget."
  },
  {
    title: "Réseau Hiérarchique",
    tag: "Projet transversal réseau",
    status: "Terminée",
    period: "2024",
    role: "Co-développeur",
    tools: "Cisco Packet Tracer · IPv4",
    desc: "Conception d'une topologie réseau câblée avec adressage IPv4 et configuration CLI des équipements Cisco (switches, routeurs)."
  },
  {
    title: "Gestion Funèbre",
    tag: "Modélisation UML",
    status: "Terminée",
    period: "2024",
    role: "Analyse & Conception",
    tools: "UML",
    desc: "Diagrammes de cas d'utilisation, de classes, de séquences et d'activités, accompagnés d'une présentation orale et d'un plan de test documenté."
  },
];

const TIMELINE = [
  { year: "2024 – Présent", title: "Licence Professionnelle SIL", place: "UATM GASA-Formation, Cotonou" },
  { year: "2023 – 2024", title: "Baccalauréat série D", place: "Collège Catholique Notre Dame des Apôtres" },
  { year: "2021", title: "Maintenance informatique & réseaux, Anglais", place: "Holy Theresa Technologies" },
  { year: "2020 – 2021", title: "BEPC", place: "Collège Catholique Saint Jean Baptiste" },
  { year: "2016 – 2017", title: "CEP", place: "Complexe Scolaire Saint Jardhel de Barnard" },
];

// Expose au reste du site (script.js et scene.js en ont besoin)
window.SKILL_CATEGORIES = SKILL_CATEGORIES;
window.QUESTS = QUESTS;
window.TIMELINE = TIMELINE;
