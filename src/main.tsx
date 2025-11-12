// Import de React
import React from 'react';
// Import de la fonction createRoot pour créer le root React
import { createRoot } from 'react-dom/client';
// Import du composant principal de l'application
import App from './App';

// Récupération de l'élément DOM root où l'application sera rendue
const container = document.getElementById('root');
// Création du root React avec l'élément container
const root = createRoot(container!);
// Rendu de l'application dans le root
// React.StrictMode active des vérifications supplémentaires en développement
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);