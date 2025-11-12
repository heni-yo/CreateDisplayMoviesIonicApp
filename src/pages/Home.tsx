// Imports des composants Ionic nécessaires pour la page
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonSpinner, IonFab, IonFabButton, IonIcon } from '@ionic/react';
// Import de l'icône "add" pour le bouton flottant
import { add } from 'ionicons/icons';
// Imports des hooks React
import { useEffect, useState } from 'react';
// Import du hook useHistory pour la navigation
import { useHistory } from 'react-router-dom';
// Import du composant FilmCard pour afficher chaque film
import FilmCard from '../components/FilmCard';
// Import des styles CSS de la page
import './Home.css';

/**
 * Interface TypeScript définissant la structure d'un film
 */
interface Film {
  id: number;
  titre: string;
  categorie: string;
  description: string;
  photo: string;
}

/**
 * Composant de la page d'accueil
 * Affiche la liste des films chargés depuis le fichier JSON
 */
const Home: React.FC = () => {
  // État pour stocker la liste des films
  const [films, setFilms] = useState<Film[]>([]);
  // État pour gérer l'affichage du spinner de chargement
  const [loading, setLoading] = useState(true);
  // Hook pour la navigation entre les pages
  const history = useHistory();

  /**
   * Effet qui s'exécute au montage du composant
   * Charge les films depuis le fichier JSON
   */
  useEffect(() => {
    const fetchFilms = async () => {
      try {
        // Simulation d'un délai de chargement de 7 secondes
        await new Promise(resolve => setTimeout(resolve, 7000));
        // Récupération des données depuis le fichier JSON
        const response = await fetch('/films.json');
        const data = await response.json();
        // Mise à jour de l'état avec les films récupérés
        setFilms(data);
      } catch (error) {
        // Gestion des erreurs lors du chargement
        console.error('Erreur lors du chargement des films:', error);
      } finally {
        // Désactivation du spinner de chargement dans tous les cas
        setLoading(false);
      }
    };

    fetchFilms();
  }, []);

  return (
    <IonPage>
      {/* En-tête de la page */}
      <IonHeader>
        <IonToolbar>
          <IonTitle>Films</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {/* En-tête qui se condense lors du scroll */}
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Films</IonTitle>
          </IonToolbar>
        </IonHeader>
        {/* Affichage conditionnel : spinner de chargement ou liste des films */}
        {loading ? (
          <div className="loading-container">
            <IonSpinner />
          </div>
        ) : (
          <div className="films-container">
            {/* Parcours de la liste des films et affichage de chaque film avec FilmCard */}
            {films.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        )}
        {/* Bouton flottant pour ajouter un nouveau film */}
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => history.push('/ajouter-film')}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Home;
