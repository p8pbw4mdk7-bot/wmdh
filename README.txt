WORLD GO PRESS V8.2 — CORRECTION INITIALISATION CARTE

Correctif : le rendu des signalements enregistrés est lancé après l’initialisation de Leaflet et de la carte. Cela évite l’erreur « Cannot read properties of null (reading addLayer) » au démarrage lorsqu’un signalement est déjà présent dans le stockage local.

WORLD GO PRESS — VERSION 8.0
NAVIGATION INTELLIGENTE, RECHERCHE DE LIEUX ET SIGNALEMENTS

CONTENU
- index.html : site vitrine
- app.html : application de navigation
- app.js : logique GPS, itinéraires, guidage vocal, lieux et signalements
- styles.css : interface Dark Navigation
- sw.js : mise à jour du cache applicatif V8.0
- manifest.webmanifest : installation PWA

NOUVEAUTÉS V8.0
1. Navigation multimodale : automobile, piéton et vélo via Valhalla.
2. Préférences : trajet le plus rapide, le plus court ou économique (ce dernier est une approximation de pondération distance/temps, pas une mesure réelle de consommation de carburant).
3. Itinéraires alternatifs et estimation de l'heure d'arrivée.
4. Recalcul automatique si le GPS détecte un écart persistant à l'itinéraire (seuil d'environ 70 m, plusieurs positions GPS successives et délai anti-boucle).
5. Guidage vocal français avec annonces de manœuvres.
6. Historique des trajets conservé dans le navigateur.
7. Recherche de lieux par catégories autour de la position ou du centre de carte, à partir des données OpenStreetMap via Overpass.
8. Signalements routiers : embouteillage, accident, route barrée, travaux, danger, route dégradée et inondation.

INSTALLATION ET TEST
1. Décompresser le ZIP.
2. Ouvrir le dossier WORLD_GO_PRESS_COMPLETE dans Visual Studio Code.
3. Lancer index.html avec Live Server.
4. Ouvrir l'application, autoriser la géolocalisation et conserver une connexion Internet.
5. Tester un itinéraire avec les modes automobile, piéton et vélo.
6. Tester une catégorie dans « Découvrir autour de moi ».
7. Pour un signalement, cliquer sur la carte afin de choisir l'emplacement, sélectionner le type, puis publier.

LIMITES À CONNAÎTRE AVANT UNE MISE EN PRODUCTION
- Le moteur de calcul utilise le serveur de démonstration public Valhalla de FOSSGIS. Il est soumis à une politique d'usage raisonnable et à des limites ; il ne constitue pas une infrastructure garantie pour un grand nombre d'utilisateurs. La documentation Valhalla demande aux applications publiées d'identifier leur client et de contacter l'équipe FOSSGIS.
- Les durées de trajet ne sont pas des données de circulation en direct. Aucun fournisseur de trafic en direct n'est encore intégré.
- Les signalements routiers sont actuellement sauvegardés dans le stockage local du navigateur. Ils ne sont donc pas encore partagés entre différents utilisateurs ou téléphones. Une base de données en ligne et une modération sont nécessaires pour la vraie fonctionnalité communautaire temps réel.
- La recherche des établissements utilise les données OSM/Overpass. La couverture, les horaires, les numéros de téléphone et les photos dépendent des informations saisies par les contributeurs ; tous les établissements ne disposent pas d'une fiche complète.
- L'historique et les favoris sont stockés localement sur l'appareil, sans synchronisation de compte.
- Le mode économique est une estimation algorithmique basée sur la distance et le temps, et non une estimation de consommation ou de coût réel de carburant.
- Les fonds cartographiques Esri sont des services tiers soumis à leurs conditions et disponibilités.
- Les fonctions GPS nécessitent une autorisation et un contexte sécurisé (HTTPS ou localhost).

SOURCES ET ATTRIBUTION
- Données cartographiques et lieux : © contributeurs OpenStreetMap, ODbL.
- Moteur d'itinéraires : Valhalla (projet open source), serveur de démonstration FOSSGIS.
- Cartes : Esri et fournisseurs indiqués dans l'attribution de la carte.


VERSION 8.1 — CORRECTIONS DE DÉMARRAGE
- Chargement Leaflet avec deux sources CDN de secours.
- Message visible si la bibliothèque ou le fond de carte ne se charge pas.
- Fond OpenStreetMap de secours si le fond Esri échoue.
- Redimensionnement de la carte après son affichage.
- Messages GPS plus précis : autorisation, localisation Windows, HTTPS/localhost.
IMPORTANT : lancer app.html via Live Server (http://127.0.0.1:5500/app.html), pas en double-cliquant sur le fichier. Autoriser la position dans le navigateur.


V8.3 — MODE DE GUIDAGE AUTOMOBILE IMMERSIF
Lorsque le mode Automobile est sélectionné et que le trajet est démarré, l'application passe en affichage immersif : carte plein écran, bandeau de prochaine manœuvre, flèche directionnelle, distance, nom de rue, métriques de trajet et commandes vocales. L'aperçu supérieur est un schéma 2D stylisé de la manœuvre, pas une reproduction 3D réelle des bâtiments ou de la rue. Les routes, la position et le guidage restent fournis par les services de cartographie et de routage existants.


V9.0 — NAVIGATION AUTOMOBILE EN PERSPECTIVE 3D
- Ajout d'une carte vectorielle MapLibre GL JS en plein écran pendant le guidage automobile.
- Perspective inclinée (pitch), rotation de la caméra selon la direction du trajet/GPS et suivi du véhicule.
- Tracé de l'itinéraire sur la carte 3D.
- Extrusion des bâtiments lorsque la couche « building » est disponible dans le style cartographique.
- Les instructions de virage continuent d'être fournies par Valhalla et l'assistant vocal.
- Les voies de circulation ne sont pas encore indiquées : elles nécessitent des données de voies fiables et disponibles pour la zone. Aucune voie n'est inventée.
- La carte 3D utilise le style public OpenFreeMap/MapLibre et nécessite Internet. La carte Leaflet existante reste disponible en dehors du mode automobile immersif.
- La vue 3D et les bâtiments peuvent varier selon la couverture cartographique et la connexion. Ce n'est pas une navigation 3D hors connexion.


INSTALLATION V9.0
1. Décompresser le ZIP dans un nouveau dossier.
2. Ouvrir le dossier dans Visual Studio Code.
3. Lancer app.html avec Live Server (ne pas ouvrir le fichier par double-clic).
4. Autoriser la géolocalisation dans le navigateur.
5. Calculer un itinéraire en mode Automobile puis cliquer sur « Démarrer le trajet » pour activer la vue 3D.
6. La vue 3D nécessite une connexion Internet. Si le service vectoriel est inaccessible, la carte 2D et le guidage V8.3 restent disponibles.


VERSION 9.1 — SIGNALEMENTS ROUTIERS VISUELS
- Chaque situation possède maintenant un pictogramme SVG distinct sur la carte : embouteillage, accident, route barrée, travaux, danger, route dégradée et inondation.
- En ouvrant le pictogramme, l'utilisateur peut choisir « Situation terminée — retirer » pour supprimer le signalement de cette installation.
- Les signalements sont automatiquement retirés après 24 heures.
- Limite actuelle : les signalements sont stockés dans le navigateur de cet appareil. Ils ne sont pas encore synchronisés entre plusieurs utilisateurs.


VERSION 9.2 — FICHES D'ÉTABLISSEMENTS ET LIEUX DE CULTE
- Ajout de fiches de lieux avec nom, description, adresse, coordonnées GPS, téléphone, horaires, services et photo lorsque ces informations sont présentes dans OpenStreetMap.
- Ajout de pictogrammes SVG propres à chaque grande catégorie d'établissement.
- Les églises chrétiennes, chapelles et paroisses disposent d'un pictogramme avec une croix, distinct des autres établissements.
- Les résultats sont présentés dans une liste de fiches et sur la carte. Un clic sur « Fiche complète » ouvre la fiche cartographique ; « Itinéraire » prépare la destination.
- Rayon de recherche : environ 5 km autour de la position GPS ou du centre actuel de la carte.
- Source : OpenStreetMap via Overpass. La qualité dépend des informations cartographiques renseignées par les contributeurs. Les champs absents sont indiqués comme non renseignés ; aucune information n'est inventée. Les photos ne sont visibles que si une image est associée à la fiche dans la source.
- Attention : le marquage « paroisse » est moins uniformément renseigné que les églises et chapelles. Une paroisse peut donc ne pas apparaître si ses données ne sont pas identifiées comme telles dans OpenStreetMap.

INSTALLATION V9.2
1. Décompresser le ZIP dans un nouveau dossier.
2. Ouvrir le dossier dans Visual Studio Code.
3. Lancer app.html avec Live Server.
4. Autoriser la géolocalisation ou déplacer la carte vers la zone à explorer.
5. Dans « Découvrir autour de moi », choisir une catégorie, puis cliquer sur « Rechercher à proximité ».
6. Pour les lieux de culte, choisir « Églises chrétiennes », « Chapelles » ou « Paroisses ». Le symbole de croix identifie ces lieux sur la carte.


VERSION 9.3 — FICHE PERSONNALISÉE DE LA MIEP
- Ajout d’une fiche permanente pour la Mission Internationale de l’Évangile de Puissance (MIEP), à Nyalla, Douala.
- Marqueur cartographique distinctif avec croix chrétienne, aux coordonnées fournies : 4.039053, 9.777979.
- Téléphone : +237 6 70 26 64 97.
- Activités communiquées : mercredi 17 h 30 — Académie de la Vie ; vendredi 17 h 30 — École de la Foi ; dimanche 10 h 00 — Culte des Mystères.
- Fondateur / Visionnaire indiqué : Apôtre Georges ABANDAH.
- La fiche apparaît dans le panneau « Découvrir autour de moi » et le bouton « Voir la MIEP sur la carte » centre la carte et ouvre sa fiche.
- Le bouton d’appel ouvre le composeur téléphonique ; le bouton itinéraire prépare la destination dans l’application.
- Les photos, les services détaillés et une description officielle validée restent à compléter. L’adresse textuelle est une indication fournie par l’utilisateur ; les coordonnées GPS sont celles fournies par l’utilisateur.

INSTALLATION V9.3
1. Décompresser le ZIP dans un nouveau dossier.
2. Ouvrir ce dossier dans Visual Studio Code.
3. Lancer app.html avec Live Server.
4. Dans « Découvrir autour de moi », retrouver la fiche MIEP puis cliquer sur « Voir la MIEP sur la carte ».
5. Vérifier que la carte se centre sur Nyalla et que le marqueur avec la croix ouvre la fiche.


VERSION 9.4 — AFFICHAGE MIEP UNIQUEMENT À LA DEMANDE
- La fiche MIEP n’est plus affichée en permanence dans le panneau de navigation.
- Aucun marqueur MIEP n’est ajouté automatiquement à l’ouverture de la carte.
- La MIEP est ajoutée aux résultats uniquement lorsque l’utilisateur lance une recherche « Églises chrétiennes » dans un rayon de 5 km autour de ses coordonnées à Nyalla.
- Son pictogramme est exactement le même type de marqueur cartographique que les autres églises chrétiennes.
- En sélectionnant son résultat, l’utilisateur peut consulter la fiche, appeler le numéro communiqué ou choisir l’église comme destination.


VERSION 10.0 — PREMIER ESPACE ENTREPRISES (PROTOTYPE FRONT-END)
- Ajout de business.html, business.css et business.js.
- Ajout d'un lien « Espace entreprises » sur le site vitrine.
- Un seul espace professionnel pour toutes les entreprises.
- Tableau de bord, profil de l'entreprise, établissements, services, promotions, statistiques et gestion de flotte (enregistrement local des véhicules).
- Ajout, modification et suppression des établissements.
- Les établissements peuvent conserver adresse, catégorie, téléphone, horaires, description et coordonnées GPS.
- Les services, promotions et véhicules peuvent être ajoutés et supprimés.
- Les données du prototype sont conservées dans localStorage sur le navigateur utilisé.
- IMPORTANT : cette version n'inclut pas encore de véritable inscription/connexion, base de données partagée, téléversement d'images, validation publique, statistiques réelles ni suivi GPS en direct. Ces fonctions nécessitent le raccordement sécurisé à un backend (prévu pour une prochaine étape).

INSTALLATION V10.0
1. Décompresser le ZIP dans un nouveau dossier.
2. Ouvrir ce dossier dans Visual Studio Code.
3. Lancer index.html avec Live Server pour accéder au site vitrine.
4. Cliquer sur « Espace entreprises » ou ouvrir directement business.html.
5. Les données saisies restent dans le navigateur local de test.


V10.1 — AUTHENTIFICATION SUPABASE
- Le projet Supabase est préconfiguré avec l’URL et la clé Publishable fournies.
- L’espace entreprises demande une connexion ou permet de créer un compte par e-mail.
- Supabase Auth gère les mots de passe; ils ne sont pas enregistrés dans le site.
- Selon les réglages Supabase, une confirmation par e-mail peut être exigée.
- IMPORTANT : cette version ajoute l’authentification uniquement. La synchronisation des fiches entreprise, établissements, services, promotions et véhicules avec les tables Supabase est l’étape suivante; les formulaires restent encore en stockage local.
- Ne jamais ajouter une clé sb_secret_ ou service_role dans le navigateur.
- Pour tester correctement, ouvrir le site via Live Server (http://localhost...), pas en double-cliquant sur le fichier HTML.

VERSION 10.2 — SYNCHRONISATION DES DONNÉES AVEC SUPABASE
- Les données de l'entreprise sont chargées depuis la table public.businesses.
- Les établissements sont chargés depuis public.business_locations.
- Les services sont chargés depuis public.business_services.
- Les promotions sont chargées depuis public.business_promotions.
- Les véhicules sont chargés depuis public.business_vehicles.
- Chaque enregistrement est associé à l'identifiant du compte connecté (owner_id) et à la fiche entreprise (business_id).
- Les ajouts, modifications et suppressions sont envoyés à Supabase; les données ne dépendent plus du stockage local du navigateur.
- Les politiques RLS existantes doivent rester activées sur les cinq tables.
- Le navigateur utilise uniquement la clé Publishable. Ne jamais utiliser une clé sb_secret_ ou service_role côté client.
- La synchronisation multi-appareils nécessite une connexion Internet et le même compte professionnel.

MISE À JOUR V10.2
1. Décompresser cette version dans un nouveau dossier.
2. Ouvrir le dossier dans VS Code.
3. Vérifier que supabase-config.js contient l'URL du projet et la clé Publishable du projet.
4. Lancer business.html avec Live Server et se connecter avec le compte professionnel existant.
5. Les informations déjà enregistrées dans le prototype local V10.0 ne sont pas importées automatiquement; elles doivent être ressaisies une fois dans cette version connectée.
6. Tester d'abord une fiche entreprise, puis un établissement. Vérifier les lignes correspondantes dans Supabase > Table Editor.


WORLD GO PRESS V10.4 — ENTREPRISES PUBLIÉES SUR LA CARTE
- La page app.html charge le client Supabase avec la clé Publishable déjà configurée.
- Le bouton « Rechercher les entreprises à proximité » lit uniquement les entreprises dont is_public=true.
- Les établissements avec latitude/longitude valides sont affichés sur la carte Leaflet dans un rayon de 30 km autour de la position GPS ou du centre de carte.
- Les fiches affichent les informations professionnelles disponibles, services et promotions.
- « Y aller » sélectionne les coordonnées GPS et utilise le calcul d’itinéraire existant.
- Les entreprises privées et les véhicules ne sont pas lus par cette fonctionnalité.
- Nécessite Internet, les politiques RLS publiques déjà créées et des coordonnées GPS valides pour les établissements.
