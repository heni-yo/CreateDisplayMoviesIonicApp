// Imports des composants Ionic nécessaires pour le formulaire
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonImg,
  IonIcon,
  IonBackButton,
  IonButtons,
} from '@ionic/react';
// Import de l'icône caméra
import { camera } from 'ionicons/icons';
// Import du hook useState pour gérer l'état du formulaire
import { useState } from 'react';
// Imports du plugin Capacitor Camera pour prendre des photos
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
// Import des styles CSS de la page
import './AjouterFilm.css';

/**
 * Composant de la page d'ajout d'un nouveau film
 * Permet de saisir les informations d'un film et de prendre une photo
 */
const AjouterFilm: React.FC = () => {
  // État pour le titre du film
  const [titre, setTitre] = useState('');
  // État pour la catégorie du film
  const [categorie, setCategorie] = useState('');
  // État pour la description du film
  const [description, setDescription] = useState('');
  // État pour la photo du film (stockée en base64)
  const [photo, setPhoto] = useState<string | null>(null);

  /**
   * Fonction asynchrone pour prendre une photo avec l'appareil photo
   * Utilise le plugin Capacitor Camera
   */
  const prendrePhoto = async () => {
    try {
      // Appel à l'API Camera de Capacitor
      const image = await Camera.getPhoto({
        quality: 90, // Qualité de l'image (0-100)
        allowEditing: false, // Désactive l'édition de l'image
        resultType: CameraResultType.DataUrl, // Retourne l'image en format Data URL (base64)
        source: CameraSource.Camera, // Utilise uniquement l'appareil photo (pas la galerie)
      });

      // Si une image a été capturée, on la stocke dans l'état
      if (image.dataUrl) {
        setPhoto(image.dataUrl);
      }
    } catch (error) {
      // Gestion des erreurs (ex: utilisateur annule la prise de photo)
      console.error('Erreur lors de la prise de photo:', error);
    }
  };

  /**
   * Gestionnaire de soumission du formulaire
   * @param e - Événement de soumission du formulaire
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // La fonctionnalité d'ajout n'est pas implémentée comme demandé
    // Pour l'instant, on affiche juste les données dans la console
    console.log('Formulaire soumis:', { titre, categorie, description, photo });
  };

  return (
    <IonPage>
      {/* En-tête de la page avec bouton de retour */}
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Ajouter un Film</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {/* Formulaire pour saisir les informations du film */}
        <form onSubmit={handleSubmit} className="film-form">
          {/* Champ de saisie pour le titre */}
          <IonItem>
            <IonLabel position="stacked">Titre du film *</IonLabel>
            <IonInput
              value={titre}
              placeholder="Entrez le titre du film"
              onIonInput={(e) => setTitre(e.detail.value!)}
              required
            />
          </IonItem>

          {/* Sélecteur de catégorie */}
          <IonItem>
            <IonLabel position="stacked">Catégorie *</IonLabel>
            <IonSelect
              value={categorie}
              placeholder="Sélectionnez une catégorie"
              onIonChange={(e) => setCategorie(e.detail.value)}
            >
              <IonSelectOption value="Action">Action</IonSelectOption>
              <IonSelectOption value="Drame">Drame</IonSelectOption>
              <IonSelectOption value="Science-Fiction">Science-Fiction</IonSelectOption>
              <IonSelectOption value="Comédie">Comédie</IonSelectOption>
              <IonSelectOption value="Thriller">Thriller</IonSelectOption>
              <IonSelectOption value="Horreur">Horreur</IonSelectOption>
              <IonSelectOption value="Romance">Romance</IonSelectOption>
            </IonSelect>
          </IonItem>

          {/* Zone de texte pour la description */}
          <IonItem>
            <IonLabel position="stacked">Description *</IonLabel>
            <IonTextarea
              value={description}
              placeholder="Entrez la description du film"
              rows={6}
              onIonInput={(e) => setDescription(e.detail.value!)}
              required
            />
          </IonItem>

          {/* Section pour la photo du film */}
          <IonItem className="photo-item">
            <IonLabel position="stacked">Photo du film</IonLabel>
            <div className="photo-container">
              {/* Affichage conditionnel : prévisualisation de la photo ou bouton pour prendre une photo */}
              {photo ? (
                <div className="photo-preview">
                  {/* Affiche la photo capturée */}
                  <IonImg src={photo} alt="Photo du film" className="preview-image" />
                  {/* Bouton pour reprendre une photo */}
                  <IonButton
                    fill="outline"
                    size="small"
                    onClick={prendrePhoto}
                    className="retake-button"
                  >
                    <IonIcon icon={camera} slot="start" />
                    Reprendre une photo
                  </IonButton>
                </div>
              ) : (
                /* Bouton pour prendre une photo si aucune photo n'a été capturée */
                <IonButton
                  fill="outline"
                  expand="block"
                  onClick={prendrePhoto}
                  className="camera-button"
                >
                  <IonIcon icon={camera} slot="start" />
                  Prendre une photo
                </IonButton>
              )}
            </div>
          </IonItem>

          {/* Bouton de soumission du formulaire */}
          <div className="form-actions">
            <IonButton
              type="submit"
              expand="block"
              className="submit-button"
              // Le bouton est désactivé si les champs obligatoires ne sont pas remplis
              disabled={!titre || !categorie || !description}
            >
              Ajouter le film
            </IonButton>
          </div>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default AjouterFilm;

