// Import des styles CSS du composant
import './ExploreContainer.css';

/**
 * Interface pour les props du composant ExploreContainer
 * (actuellement vide, mais peut être étendue si nécessaire)
 */
interface ContainerProps { }

/**
 * Composant ExploreContainer
 * Composant de démonstration par défaut d'Ionic
 * Affiche un message d'accueil avec un lien vers la documentation
 */
const ExploreContainer: React.FC<ContainerProps> = () => {
  return (
    <div id="container">
      <strong>Ready to create an app?</strong>
      <p>Start with Ionic <a target="_blank" rel="noopener noreferrer" href="https://ionicframework.com/docs/components">UI Components</a></p>
    </div>
  );
};

export default ExploreContainer;
