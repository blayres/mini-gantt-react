# Mini Gantt React

Une petite application React permettant d’afficher et de manipuler un diagramme de Gantt.

---

## Objectif

- Afficher un planning sous forme de diagramme de Gantt
- Permettre de déplacer et redimensionner les tâches
- Ajouter, modifier et supprimer des tâches
- Fournir une expérience utilisateur simple et interactive

---

## Technologies

- React avec Vite
- CSS Modules pour le style
- Gestion d’état avec `useState` et interactions avec `useEffect`
- Pas de librairie de Gantt externe utilisée

---

## Installation

1. Cloner le dépôt :
```bash
git clone https://github.com/votre-utilisateur/mini-gantt.git
cd mini-gantt
```

2. Installer les dépendances :
```bash
npm install
# ou
yarn
```

3. Lancer le projet en mode développement :
```bash
npm run dev
# ou
yarn dev
```

Le projet sera accessible sur http://localhost:5173


## Structure du projet
```bash
src/
 ├─ components/
 │   ├─ Gantt/                       
 │   │   ├─ Gantt.jsx                 # Composant principal Gantt
 │   │   ├─ TaskRow.jsx               # Ligne d’une tâche avec drag & resize
 │   │   └─ TaskModal.jsx             # Modal pour éditer les tâches
 ├─ data/
 │   └─ tasks.js                       # Données initiales des tâches
 ├─ utils/
 │   └─ dateUtils.js                   # Fonctions pour calculer les dates et le calendrier
 └─ App.jsx
```

 ## Fonctionnalités

- Affichage des tâches avec timeline mensuelle
- Déplacer une tâche sur la timeline (drag & drop)
- Redimensionner une tâche en étendant ou réduisant sa durée
- Ajouter une nouvelle tâche avec un bouton
- Éditer ou supprimer une tâche via un modal interactif
