// Imports des composants Ionic nécessaires pour la carte de film
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonImg, IonChip, IonLabel, IonIcon, IonButton } from '@ionic/react';
// Imports des icônes de cœur (plein et vide) pour les favoris
import { heart, heartOutline } from 'ionicons/icons';
// Import du hook useState pour gérer l'état des favoris
import { useState } from 'react';
// Import des styles CSS du composant
import './FilmCard.css';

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
 * Interface pour les props du composant FilmCard
 */
interface FilmCardProps {
  film: Film;
}

/**
 * Composant FilmCard
 * Affiche une carte avec les informations d'un film
 * Inclut une fonctionnalité de favoris (cœur)
 * @param film - L'objet film à afficher
 */
const FilmCard: React.FC<FilmCardProps> = ({ film }) => {
  // État pour savoir si le film est en favoris ou non
  const [isFavorite, setIsFavorite] = useState(false);

  /**
   * Fonction pour basculer l'état favori du film
   * Change l'icône de cœur vide à cœur plein et vice versa
   */
  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <IonCard className="film-card">
      {/* Container pour l'image du film avec le bouton favori par-dessus */}
      <div className="film-image-container">
        {/* Image du film */}
        <IonImg src={film.photo} alt={film.titre} className="film-image" />
        {/* Bouton favori (cœur) positionné par-dessus l'image */}
        <IonButton
          fill="clear"
          className="heart-button"
          onClick={toggleFavorite}
        >
          {/* Icône de cœur qui change selon l'état favori */}
          <IonIcon
            icon={isFavorite ? heart : heartOutline}
            className={isFavorite ? 'heart-icon filled' : 'heart-icon'}
          />
        </IonButton>
      </div>
      {/* En-tête de la carte avec le titre du film */}
      <IonCardHeader>
        <IonCardTitle>{film.titre}</IonCardTitle>
      </IonCardHeader>
      {/* Contenu de la carte avec la catégorie et la description */}
      <IonCardContent>
        {/* Badge affichant la catégorie du film */}
        <IonChip color="primary" className="category-chip">
          <IonLabel>{film.categorie}</IonLabel>
        </IonChip>
        {/* Description du film */}
        <p className="film-description">{film.description}</p>
      </IonCardContent>
    </IonCard>
  );
};

export default FilmCard;

