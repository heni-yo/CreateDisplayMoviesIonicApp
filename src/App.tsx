// Imports pour la gestion du routage React
import { Redirect, Route } from 'react-router-dom';
// Imports des composants Ionic React nécessaires
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
// Import du routeur Ionic pour React
import { IonReactRouter } from '@ionic/react-router';
// Imports des pages de l'application
import Home from './pages/Home';
import AjouterFilm from './pages/AjouterFilm';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
// Import du mode sombre qui s'adapte au système
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

// Initialisation d'Ionic React
setupIonicReact();

/**
 * Composant principal de l'application
 * Définit la structure de routage et les différentes pages accessibles
 */
const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        {/* Route vers la page d'accueil qui affiche la liste des films */}
        <Route exact path="/home">
          <Home />
        </Route>
        {/* Route vers la page d'ajout d'un nouveau film */}
        <Route exact path="/ajouter-film">
          <AjouterFilm />
        </Route>
        {/* Redirection par défaut vers la page d'accueil */}
        <Route exact path="/">
          <Redirect to="/home" />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
