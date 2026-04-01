const questions = [
  {
    id: 1,
    type: "single",
    context: `En tant qu'ingénieur en développement des systèmes numériques au Ministère de la Transformation Numérique et de la Modernisation de l'Administration (MTNMA), vous participez à la conception d'un portail citoyen permettant aux usagers d'effectuer des démarches administratives en ligne. Le portail doit être accessible en arabe et en français, fonctionner sur des connexions à faible débit (zones rurales), et être utilisable sur des smartphones d'entrée de gamme.

L'équipe produit a défini la user story suivante : "En tant que citoyen, je veux soumettre une demande de document administratif en ligne pour éviter de me déplacer."

L'équipe backend a développé une API REST complète. L'équipe UX/UI a fourni des maquettes montrant un formulaire en plusieurs étapes (wizard) avec téléversement de pièces justificatives.

Le développeur front-end junior propose l'architecture suivante : une Single Page Application (SPA) React avec un state management global via Redux, chargement de toutes les étapes du formulaire au démarrage, et stockage des fichiers téléversés en base64 dans le store Redux en attendant la soumission finale.`,
    question: `Parmi les actions suivantes, laquelle représente l'évaluation technique la plus rigoureuse de cette architecture proposée ?`,
    options: [
      { id: "a", text: `Accepter l'architecture proposée car React et Redux sont des technologies modernes et éprouvées. Le chargement initial complet garantit une navigation fluide entre les étapes du formulaire, et le stockage en base64 dans Redux simplifie la gestion des fichiers.` },
      { id: "b", text: `Rejeter l'ensemble de l'architecture React/Redux et proposer un rendu côté serveur (SSR) pur avec des formulaires HTML traditionnels. Cela garantit la compatibilité maximale avec les appareils anciens et les connexions lentes, car aucun JavaScript n'est nécessaire côté client.` },
      { id: "c", text: `Proposer de remplacer Redux par l'API Context de React, qui est plus légère. Conserver le reste de l'architecture, y compris le stockage des fichiers en base64 dans le state global, car Context consomme moins de mémoire que Redux.` },
      { id: "d", text: `Aucune des réponses proposées.` },
      { id: "e", text: `Approuver l'utilisation de React mais proposer de migrer vers Next.js pour bénéficier du Server-Side Rendering (SSR), ce qui résout tous les problèmes de performance sur les appareils d'entrée de gamme et les connexions lentes.` }
    ],
    correctAnswers: ["d"],
    analysis: `La bonne réponse est "Aucune des réponses proposées" car chaque option présente des failles significatives ou ne traite que partiellement les problèmes identifiés.

Les problèmes fondamentaux de l'architecture proposée sont :
1. Le stockage de fichiers en base64 dans Redux est catastrophique pour la mémoire (+33% de taille, saturation RAM des smartphones d'entrée de gamme).
2. Le chargement complet au démarrage est un anti-pattern pour les connexions lentes (TTI excessif).
3. L'absence de persistance locale signifie perte totale en cas de déconnexion.

L'approche experte : lazy loading, upload progressif via FormData, persistance dans IndexedDB, approche hybride SSR, Service Worker pour le hors-ligne.`
  },
  {
    id: 2,
    type: "multiple",
    context: `En tant qu'ingénieur fullstack au MTNMA, vous êtes chargé de concevoir l'architecture d'une plateforme de gestion des correspondances officielles entre les ministères. Cette plateforme doit gérer un volume quotidien de ~500 correspondances, supporter la recherche plein texte sur des documents numérisés (OCR), envoyer des notifications en temps réel aux destinataires, et maintenir un historique complet et auditable de chaque correspondance. L'équipe a des compétences en JavaScript/TypeScript (Node.js, React) et en Python (Django).

L'architecte précédent a proposé une architecture monolithique avec Django, en utilisant Celery pour les tâches asynchrones et PostgreSQL comme unique base de données. Un autre développeur senior propose de tout migrer vers une architecture microservices avec Node.js, en argumentant que c'est "plus moderne et plus scalable".`,
    question: `Parmi les affirmations suivantes, lesquelles représentent avec précision les compromis architecturaux et la recommandation la plus adaptée pour ce contexte spécifique ?`,
    options: [
      { id: "a", text: `L'architecture microservices avec Node.js est clairement supérieure car elle permet de scaler indépendamment chaque fonctionnalité. De plus, Node.js est intrinsèquement plus performant que Django pour les applications en temps réel grâce à son modèle d'événements non-bloquant.` },
      { id: "b", text: `L'architecture monolithique Django avec Celery est un choix raisonnable pour le volume actuel. Cependant, elle présente des risques à long terme car le couplage fort entre les modules rendra difficile l'évolution indépendante des fonctionnalités.` },
      { id: "c", text: `Aucune des réponses proposées.` },
      { id: "d", text: `Une architecture monolithique modulaire ("modular monolith") constitue le meilleur compromis. Elle structure le code en modules fortement découplés (correspondances, notifications, OCR, audit) avec des interfaces bien définies, tout en évitant la complexité opérationnelle des microservices. Cette approche préserve la possibilité d'extraire un module en microservice si un besoin de scalabilité spécifique se présente à l'avenir.` },
      { id: "e", text: `Il faut adopter une architecture event-driven complète avec Apache Kafka comme bus de messages central, même pour un volume de 500 correspondances/jour. Cela garantit la scalabilité future et le découplage total entre les services dès le premier jour.` }
    ],
    correctAnswers: ["b", "d"],
    analysis: `L'architecture monolithique modulaire (option D) est le meilleur compromis : simplicité opérationnelle, discipline architecturale via des frontières de modules, et possibilité de migrer vers des microservices si un besoin réel émerge (principe YAGNI). L'option B est partiellement correcte dans son analyse des risques. Kafka (option E) est du surdimensionnement pour 500 correspondances/jour.`
  },
  {
    id: 3,
    type: "multiple",
    context: `En tant qu'ingénieur front-end au MTNMA, vous développez une application React pour la gestion des ressources humaines de la fonction publique. L'application affiche un tableau de bord complexe avec plusieurs composants interdépendants : une liste paginée de 10 000+ fonctionnaires, des graphiques statistiques dynamiques, et des filtres avancés. Les utilisateurs signalent que l'interface devient extrêmement lente après quelques minutes d'utilisation.

Votre analyse avec React DevTools révèle que :
1. À chaque changement de filtre, l'ensemble du tableau de bord se re-rend complètement.
2. La liste de fonctionnaires crée un nouveau tableau d'objets à chaque rendu via .map().filter().
3. Chaque ligne du tableau passe une fonction de callback inline onClick={() => handleSelect(id)} comme prop.`,
    question: `Face à ce diagnostic, quelle(s) stratégie(s) d'optimisation représente(nt) l'approche la plus rigoureuse et complète ?`,
    options: [
      { id: "a", text: `Appliquer systématiquement React.memo à tous les composants de l'application sans discrimination. Cela garantit qu'aucun composant ne se re-rend inutilement.` },
      { id: "b", text: `Utiliser useMemo pour mémoriser le résultat des transformations de données (.map().filter()). Utiliser useCallback pour stabiliser les références des fonctions de callback. Puis envelopper les composants enfants avec React.memo pour qu'ils ne se re-rendent que lorsque leurs props changent réellement.` },
      { id: "c", text: `Migrer immédiatement l'ensemble de l'application de React vers Svelte ou SolidJS, qui n'utilisent pas de Virtual DOM et offrent de meilleures performances par défaut.` },
      { id: "d", text: `Restructurer la gestion de l'état en séparant les états des filtres, de la liste et des graphiques dans des contextes React distincts ou en utilisant des sélecteurs granulaires (ex: Zustand, Redux Toolkit createSelector) pour que chaque composant ne souscrive qu'aux données dont il dépend.` },
      { id: "e", text: `Implémenter la virtualisation de la liste (ex: react-window ou react-virtuoso) pour ne rendre dans le DOM que les lignes visibles à l'écran, réduisant drastiquement le nombre de nœuds DOM pour une liste de 10 000+ éléments.` },
      { id: "f", text: `Aucune de ces réponses.` }
    ],
    correctAnswers: ["b", "d", "e"],
    analysis: `Les trois réponses correctes adressent chacune une cause distincte :
- Option B (useMemo/useCallback/React.memo) : résout les problèmes 2 et 3 (stabilisation des références).
- Option D (état granulaire) : résout le problème 1 (re-rendus globaux).
- Option E (virtualisation) : optimisation essentielle pour les listes de grande taille (10 000+ éléments).
L'application aveugle de React.memo (option A) est un anti-pattern si les props changent fréquemment.`
  },
  {
    id: 4,
    type: "single",
    context: `En tant qu'ingénieur back-end au MTNMA, vous concevez une API REST pour un système de gestion des actes d'état civil (naissances, mariages, décès). L'API doit supporter une montée en charge progressive, garantir la cohérence des données, et permettre l'intégration future avec d'autres systèmes gouvernementaux.

Un développeur junior propose :
POST /api/createBirthCertificate
Body: { "father_name": "...", "birth_date": "15/03/2025", "attachments": ["base64_encoded_scan_1", ...] }
Réponse 200: { "status": "success", "certificate_id": 12345 }
Réponse 200: { "status": "error", "message": "Duplicate entry" }`,
    question: `Parmi les évaluations suivantes, laquelle identifie avec le plus de précision et d'exhaustivité les problèmes de conception de cette API ?`,
    options: [
      { id: "a", text: `L'API est globalement bien conçue. Le seul problème est le format de date qui devrait utiliser ISO 8601 (YYYY-MM-DD). Le reste est acceptable.` },
      { id: "b", text: `Le problème principal est l'envoi des pièces jointes en base64 dans le corps JSON. Il faut utiliser multipart/form-data. Le reste est correct.` },
      { id: "c", text: `Aucune des réponses proposées.` },
      { id: "d", text: `L'URL viole les conventions REST (verbe "create" → POST /api/birth-certificates). Le format de date doit être ISO 8601. Les codes HTTP doivent être sémantiquement corrects (201 Created, 409 Conflict, pas 200 pour tout). Les pièces jointes en base64 surchargent la mémoire → endpoint de téléversement séparé. L'API doit implémenter l'idempotence via une clé d'idempotence pour les retries réseau.` },
      { id: "e", text: `Il faut migrer l'API de REST vers GraphQL pour permettre aux communes de ne récupérer que les champs dont elles ont besoin.` }
    ],
    correctAnswers: ["d"],
    analysis: `L'option D identifie les 5 problèmes majeurs : convention de nommage REST (ressources, pas verbes), codes HTTP sémantiques, gestion des fichiers, format de date ISO 8601, et idempotence pour la fiabilité réseau. Dans le contexte des communes rurales avec connectivité instable, l'idempotence est critique pour éviter les doublons d'actes de naissance.`
  },
  {
    id: 5,
    type: "single",
    context: `En tant qu'ingénieur fullstack au MTNMA, vous travaillez sur un système de gestion des rendez-vous administratifs. Le système est soumis à un problème récurrent : lors de périodes de forte affluence, plusieurs citoyens réservent simultanément le même créneau, créant des doubles réservations.

Le code actuel :
app.post('/api/reservations', async (req, res) => {
  const { slotId, citizenId } = req.body;
  // Étape 1 : Vérifier si le créneau est disponible
  const slot = await db.query('SELECT * FROM slots WHERE id = $1 AND status = $2', [slotId, 'available']);
  if (slot.rows.length === 0) return res.status(409).json({ error: 'Non disponible' });
  // Étape 2 : Marquer le créneau comme réservé
  await db.query('UPDATE slots SET status = $1, citizen_id = $2 WHERE id = $3', ['reserved', citizenId, slotId]);
  // Étape 3 : Créer la réservation
  await db.query('INSERT INTO reservations (slot_id, citizen_id, created_at) VALUES ($1, $2, NOW())', [slotId, citizenId]);
  res.status(201).json({ message: 'Réservation confirmée' });
});`,
    question: `Quelle analyse identifie avec le plus de précision la cause racine et propose la solution la plus robuste ?`,
    options: [
      { id: "a", text: `Le problème est que Node.js est mono-thread et ne peut pas gérer les requêtes concurrentes. Il faut migrer vers Spring Boot (Java) multi-thread.` },
      { id: "b", text: `La cause racine est une race condition "check-then-act". La solution : UPDATE slots SET status = 'reserved', citizen_id = $1 WHERE id = $2 AND status = 'available' RETURNING *. Cette opération atomique élimine la race condition.` },
      { id: "c", text: `Le problème est l'absence de transaction SQL. Il suffit d'envelopper les trois requêtes dans BEGIN...COMMIT pour garantir l'atomicité.` },
      { id: "d", text: `La solution est d'implémenter une file d'attente (RabbitMQ) pour sérialiser toutes les demandes de réservation séquentiellement.` },
      { id: "e", text: `Aucune des réponses proposées.` }
    ],
    correctAnswers: ["b"],
    analysis: `L'option B identifie précisément la cause racine (race condition "check-then-act") et propose la solution la plus élégante et performante : l'UPDATE atomique conditionnel. L'option C (transactions) ne résout PAS le problème avec le niveau d'isolation par défaut READ COMMITTED. L'option D (file d'attente) est une sur-ingénierie massive pour un problème résolvable par une simple requête SQL.`
  },
  {
    id: 6,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, vous êtes chargé de moderniser un système legacy de gestion du courrier administratif. L'application existante est un monolithe Java/JSP sur Tomcat avec une base Oracle. Le système gère ~2000 courriers/jour pour 15 ministères.

Un consultant externe propose :
1. Réécriture complète en microservices Node.js en 18 mois.
2. Migration Oracle vers MongoDB.
3. Déploiement sur Kubernetes dès le premier sprint.
4. Basculement "big bang" à la fin du projet.`,
    question: `Quelle évaluation représente l'analyse la plus rigoureuse de ce plan de migration ?`,
    options: [
      { id: "a", text: `Le plan est solide. La réécriture complète est la seule façon d'éliminer la dette technique. MongoDB est judicieux pour les documents JSON, et Kubernetes garantit la scalabilité.` },
      { id: "b", text: `Aucune des réponses proposées.` },
      { id: "c", text: `Le plan est correct mais le délai est trop optimiste. Il faut prévoir 24 à 30 mois et commencer par la migration vers MongoDB.` },
      { id: "d", text: `Proposer une approche incrémentale "Strangler Fig" : extraire les modules un par un, rediriger progressivement le trafic via une API Gateway. Conserver PostgreSQL/Oracle pour les données relationnelles transactionnelles. Déployer d'abord en conteneurs Docker simples avant d'évaluer le besoin réel de Kubernetes.` },
      { id: "e", text: `Accepter la réécriture en microservices mais exiger Spring Boot (Java) au lieu de Node.js vu les compétences existantes de l'équipe.` }
    ],
    correctAnswers: ["d"],
    analysis: `L'option D est correcte car elle applique le patron Strangler Fig (migration progressive), conserve la base relationnelle pour des données fondamentalement transactionnelles (workflow, audit, ACID), évite la sur-ingénierie de Kubernetes pour un premier déploiement, et rejette le basculement "big bang" (une des stratégies les plus risquées en génie logiciel).`
  },
  {
    id: 7,
    type: "multiple",
    context: `En tant qu'ingénieur front-end au MTNMA, vous développez un portail web bilingue (arabe et français), conforme aux normes WCAG 2.1 niveau AA, avec Vue.js 3.

Un développeur junior a implémenté :
- Traductions codées en dur : {{ lang === 'ar' ? 'مرحبا' : 'Bienvenue' }}
- Le changement de langue recharge complètement la page.
- RTL géré par un simple dir="rtl" sur le <body> sans adaptation CSS.
- Les formulaires utilisent des placeholder comme seul moyen d'étiquetage.`,
    question: `Lesquelles des évaluations suivantes identifient correctement les problèmes et proposent des corrections professionnelles ?`,
    options: [
      { id: "a", text: `Aucune de ces réponses.` },
      { id: "b", text: `L'utilisation de conditions ternaires rend le code non maintenable. Il faut adopter une bibliothèque i18n (ex: vue-i18n) avec des fichiers JSON séparés par langue, chargement dynamique sans rechargement, support du pluriel et interpolation.` },
      { id: "c", text: `La gestion du RTL nécessite des propriétés CSS logiques (margin-inline-start au lieu de margin-left, padding-inline-end au lieu de padding-right). Certains éléments visuels (icônes directionnelles, progressions, tableaux) peuvent nécessiter une inversion explicite.` },
      { id: "d", text: `L'utilisation de placeholder comme seul étiquetage viole WCAG. Chaque champ doit avoir un <label> visible associé via for/id, et les messages d'erreur liés au champ via aria-describedby.` },
      { id: "e", text: `La solution est d'utiliser Google Translate intégré dans le navigateur pour gérer la traduction. Cela élimine le besoin de bibliothèque i18n.` }
    ],
    correctAnswers: ["b", "c", "d"],
    analysis: `Les options B, C et D adressent chacune un problème distinct et critique :
- B : L'externalisation des traductions est une bonne pratique fondamentale pour la maintenabilité.
- C : Les propriétés CSS logiques sont la solution moderne pour le RTL/LTR automatique.
- D : L'accessibilité n'est pas optionnelle pour un service public. Les placeholders comme étiquettes est l'une des erreurs WCAG les plus courantes.`
  },
  {
    id: 8,
    type: "single",
    context: `En tant qu'ingénieur back-end au MTNMA, vous concevez un système d'authentification pour une plateforme interministérielle centralisant l'accès à plusieurs applications internes. Exigences : SSO, gestion fine des autorisations par ministère, 2FA pour les rôles sensibles, et révocation immédiate de l'accès.

Un développeur propose : chaque application gère sa propre authentification avec une base d'utilisateurs locale et une synchronisation des mots de passe toutes les 24 heures.`,
    question: `Quelle architecture est la plus sécurisée, maintenable et conforme aux exigences ?`,
    options: [
      { id: "a", text: `Centraliser avec un IdP basé sur OpenID Connect (OIDC). L'IdP émet des JWT de 15 minutes. Chaque application valide le JWT localement sans contacter l'IdP. Les refresh tokens permettent d'obtenir de nouveaux access tokens.` },
      { id: "b", text: `Utiliser une solution LDAP centralisée. Chaque application interroge le serveur LDAP à chaque requête pour vérifier les autorisations en temps réel.` },
      { id: "c", text: `Aucune des réponses proposées.` },
      { id: "d", text: `Adopter des sessions centralisées dans Redis. Toutes les applications partagent le même store de sessions. L'authentification via un formulaire unique, et Redis permet la révocation instantanée.` },
      { id: "e", text: `Implémenter OAuth 2.0 complet avec des JWT contenant toutes les permissions de l'utilisateur pour tous les ministères afin de minimiser les appels au serveur d'autorisation.` }
    ],
    correctAnswers: ["c"],
    analysis: `Chaque option a une faille critique :
- A : JWT avec validation locale = révocation impossible pendant 15 min (inacceptable pour l'exigence 4).
- B : LDAP à chaque requête = point de défaillance unique. Pas de SSO ni 2FA natif.
- D : Sessions Redis partagées = pas de vrai SSO, pas de 2FA natif, couplage fort.
- E : Toutes les permissions dans le JWT = tokens volumineux, violation du moindre privilège.

L'architecture experte combinerait : OIDC pour SSO/2FA, JWT courts + token blacklist Redis pour la révocation immédiate, et un service d'autorisation séparé (ex: OPA).`
  },
  {
    id: 9,
    type: "multiple",
    context: `En tant qu'ingénieur DevOps/Fullstack au MTNMA, vous conteneurisez une application web (React + Node.js/Express + PostgreSQL).

Le Dockerfile du backend :
FROM node:20
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["node", "dist/server.js"]

Le docker-compose.yml contient les identifiants en dur :
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: admin123
      POSTGRES_USER: admin`,
    question: `Lesquelles des évaluations suivantes identifient correctement les problèmes et proposent des corrections conformes aux bonnes pratiques ?`,
    options: [
      { id: "a", text: `Le Dockerfile est correct et suit les bonnes pratiques. L'image node:20 est standard, et copier tout le répertoire garantit que rien ne manque.` },
      { id: "b", text: `Il faut un build multi-stage (node:20 pour le build, node:20-alpine pour la production avec npm ci --only=production). Copier d'abord package*.json pour exploiter le cache Docker. Ajouter un .dockerignore.` },
      { id: "c", text: `Les identifiants en dur dans docker-compose.yml sont une faille de sécurité critique. Les secrets doivent être dans un .env non versionné ou via Docker Secrets / gestionnaire de secrets externe.` },
      { id: "d", text: `Aucune de ces réponses.` },
      { id: "e", text: `Le seul problème est l'absence d'un health check pour PostgreSQL. Il faut ajouter un healthcheck et depends_on avec condition: service_healthy.` }
    ],
    correctAnswers: ["b", "c"],
    analysis: `Options B et C sont correctes :
- B : L'image node:20 (~1 Go) vs Alpine (~150 Mo). Le build multi-stage exclut les devDependencies de l'image finale. L'ordre COPY pour le cache Docker est crucial. npm ci garantit des builds reproductibles.
- C : Les identifiants en dur dans un fichier versionné sont un anti-pattern de sécurité majeur pour une application gouvernementale.`
  },
  {
    id: 10,
    type: "single",
    context: `En tant qu'ingénieur back-end au MTNMA, vous développez un système de notification en temps réel pour une plateforme interministérielle (courriers, changements de statut, tâches assignées). L'équipe utilise Node.js/Express.

Trois propositions : polling REST toutes les 5 secondes, Server-Sent Events (SSE), ou WebSockets (Socket.io).`,
    question: `Quelle analyse évalue le plus correctement les trois technologies et recommande l'approche la plus adaptée ?`,
    options: [
      { id: "a", text: `Les WebSockets (Socket.io) sont la seule solution viable. SSE est obsolète et limité. Le polling est toujours un anti-pattern.` },
      { id: "b", text: `Le polling REST toutes les 5 secondes est la solution la plus simple et fiable. Les WebSockets et SSE ajoutent une complexité inutile.` },
      { id: "c", text: `Aucune des réponses proposées.` },
      { id: "d", text: `Pour ce cas (notifications serveur→client), les SSE constituent le meilleur compromis : connexion HTTP persistante unidirectionnelle, plus simple que les WebSockets, nativement supporté par les navigateurs, s'intègre avec l'infrastructure HTTP existante, et gère automatiquement la reconnexion. Les WebSockets seraient une sur-ingénierie car la bidirectionnalité n'est pas nécessaire.` },
      { id: "e", text: `Il faut utiliser les trois simultanément : WebSockets comme canal principal, SSE comme fallback, et polling en dernier recours.` }
    ],
    correctAnswers: ["d"],
    analysis: `SSE est idéal pour la diffusion serveur→client. Avantages : fonctionne sur HTTP standard (traverse proxies/load balancers), authentification via headers HTTP classiques, reconnexion native avec Last-Event-ID. Les WebSockets sont justifiés seulement pour la communication bidirectionnelle (chat, jeux, collaboration temps réel).`
  },
  {
    id: 11,
    type: "single",
    context: `En tant qu'ingénieur fullstack au MTNMA, vous travaillez sur une application de gestion des marchés publics (Spring Boot + Angular + PostgreSQL). Un bug critique : les soumissions dans les dernières secondes avant la date limite sont parfois acceptées après la date limite.

Le code :
@PostMapping("/offers")
public ResponseEntity<?> submitOffer(@RequestBody OfferDTO offer) {
    Tender tender = tenderRepo.findById(offer.getTenderId()).orElseThrow();
    if (LocalDateTime.now().isAfter(tender.getDeadline())) {
        return ResponseEntity.status(403).body("Deadline passed");
    }
    Offer saved = offerRepo.save(mapToEntity(offer));
    tender.setOfferCount(tender.getOfferCount() + 1);
    tenderRepo.save(tender);
    return ResponseEntity.status(201).body(saved);
}`,
    question: `Quelle analyse identifie avec le plus de précision et d'exhaustivité les problèmes architecturaux de ce code ?`,
    options: [
      { id: "a", text: `Le seul problème est le décalage d'horloge. Il faut synchroniser les serveurs via NTP.` },
      { id: "b", text: `Aucune des réponses proposées.` },
      { id: "c", text: `Trois problèmes fondamentaux : (1) Vérification de la date côté applicatif → race condition et décalage d'horloge, à déplacer dans la BDD. (2) Absence de @Transactional → incohérence si l'UPDATE échoue. (3) getOfferCount() + 1 est une race condition "lost update" → UPDATE atomique ou COUNT dynamique.` },
      { id: "d", text: `Le problème est que Spring Boot n'est pas adapté pour les opérations temps-réel. Il faut migrer vers Spring WebFlux.` },
      { id: "e", text: `Il suffit d'ajouter @Transactional et de synchroniser les horloges via NTP. La transaction garantira l'atomicité et la cohérence.` }
    ],
    correctAnswers: ["c"],
    analysis: `L'option C identifie les 3 problèmes : (1) La comparaison LocalDateTime.now() utilise l'horloge applicative (décalage possible). Déplacer la vérification dans la requête SQL rend l'opération atomique. (2) Sans @Transactional, les opérations sont dans des transactions séparées. (3) L'opération read-modify-write sur le compteur est un "lost update" classique.`
  },
  {
    id: 12,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, vous concevez la base de données d'un système national d'identité numérique (~4,5 millions de citoyens). Exigences : recherche par nom (arabe et français), NNI, date/lieu de naissance. Temps de réponse < 500ms, disponibilité 99,9%.

Un développeur propose :
CREATE TABLE citizens (
    id SERIAL PRIMARY KEY,
    full_data JSONB NOT NULL
);
Il argumente que JSONB offre une flexibilité maximale sans migration.`,
    question: `Quelle évaluation est la plus rigoureuse ?`,
    options: [
      { id: "a", text: `Le schéma JSONB est un bon choix. Il suffit d'ajouter des index GIN pour les champs recherchés.` },
      { id: "b", text: `Le JSONB est inadapté. Il faut utiliser MongoDB, conçu pour les documents JSON.` },
      { id: "c", text: `Aucune des réponses proposées.` },
      { id: "d", text: `Utiliser des colonnes typées pour les données critiques (NNI, noms, dates) avec des index B-tree, des index trigrammes (pg_trgm) pour la recherche floue par nom, et conserver le JSONB uniquement pour des métadonnées extensibles non critiques. Ce schéma hybride offre les contraintes d'intégrité (NOT NULL, UNIQUE sur NNI, CHECK) et la flexibilité.` },
      { id: "e", text: `Normaliser complètement en 3NF avec des tables séparées et des vues matérialisées pour les requêtes complexes.` }
    ],
    correctAnswers: ["d"],
    analysis: `L'option D est correcte : colonnes typées pour l'intégrité (UNIQUE sur NNI = pas de doublons, NOT NULL = pas de citoyens sans nom), index trigrammes pg_trgm pour la recherche floue (noms arabes translittérés), JSONB pour les métadonnées extensibles. Le "tout JSONB" empêche toute contrainte d'intégrité au niveau BDD, ce qui est inacceptable pour un registre national d'identité.`
  },
  {
    id: 13,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, vous encadrez 4 développeurs juniors sur un projet Agile/Scrum. Le Product Owner est frustré : les fonctionnalités livrées ne correspondent pas aux attentes, les bugs en production sont fréquents.

Votre analyse révèle :
1. User stories vagues sans critères d'acceptation.
2. Pas de code review, push direct sur main.
3. Aucun test automatisé, tests manuels par le développeur qui a écrit le code.
4. Estimations "au feeling" sans discussion technique.`,
    question: `Quel plan d'amélioration est le plus complet et professionnel ?`,
    options: [
      { id: "a", text: `Imposer immédiatement le TDD strict à toute l'équipe avec couverture de code 100%. C'est le moyen le plus rapide d'améliorer la qualité.` },
      { id: "b", text: `Le problème est organisationnel. Il faut remplacer Scrum par Kanban pour éliminer la pression des sprints.` },
      { id: "c", text: `Plan progressif sur 3-4 sprints : (1) Critères d'acceptation Given/When/Then obligatoires + flux Git structuré avec merge requests. (2) Revue de code par un pair + tests unitaires sur le nouveau code uniquement. (3) Tests d'intégration, puis TDD progressif + Planning Poker pour les estimations.` },
      { id: "d", text: `Recruter un testeur QA dédié pour prendre en charge tous les tests. Les développeurs doivent se concentrer uniquement sur le code.` },
      { id: "e", text: `Aucune de ces réponses.` }
    ],
    correctAnswers: ["c"],
    analysis: `L'option C démontre un leadership technique mature : progressivité (une pratique à la fois), prioritisation correcte (critères d'acceptation en premier pour résoudre le problème du PO), pas de rattrapage sur le code existant (stratégie "boy scout"), et estimations collaboratives (Planning Poker). Imposer TDD strict + 100% couverture à une équipe junior est contre-productif.`
  },
  {
    id: 14,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, un audit de sécurité d'un portail citoyen (React + Django REST Framework) révèle :

1. Formulaire de connexion vulnérable au brute force (pas de rate limiting).
2. Stack traces détaillées en production.
3. Fichiers téléversés validés uniquement par type MIME du navigateur.
4. JWT stockés dans localStorage.
5. CORS permissif (Access-Control-Allow-Origin: *) et absence de CSRF.`,
    question: `Quel plan de remédiation est le plus approprié pour l'ensemble des vulnérabilités ?`,
    options: [
      { id: "a", text: `Aucune des réponses proposées.` },
      { id: "b", text: `Le plus critique est le JWT dans localStorage (XSS). Il faut migrer vers des cookies HttpOnly. Le reste est secondaire.` },
      { id: "c", text: `Traiter tout simultanément : (1) Rate limiting + CAPTCHA progressif. (2) Désactiver DEBUG, messages génériques au client, logs détaillés côté serveur. (3) Valider fichiers par magic bytes, limiter taille, whitelist de types, stockage hors webroot. (4) JWT dans cookies HttpOnly, Secure, SameSite=Lax. (5) CORS avec whitelist stricte + protection CSRF.` },
      { id: "d", text: `Mettre en place un WAF (Web Application Firewall) devant le portail. Le WAF bloquera automatiquement toutes les attaques sans modification du code.` },
      { id: "e", text: `La solution est HTTPS + certificat SSL valide. Le chiffrement du trafic protège contre toutes les attaques mentionnées.` }
    ],
    correctAnswers: ["c"],
    analysis: `L'option C traite exhaustivement chaque vulnérabilité : rate limiting (brute force), gestion d'erreurs (information disclosure), validation magic bytes (la vérification MIME est triviale à contourner), cookies HttpOnly (localStorage accessible via XSS), CORS strict + CSRF (Access-Control-Allow-Origin: * = tout site peut requêter l'API).`
  },
  {
    id: 15,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, vous mettez en place une stratégie de tests pour une application critique de gestion budgétaire (Angular + Spring Boot). L'application gère des calculs financiers complexes et des workflows d'approbation multi-niveaux. Aucun test automatisé n'existe actuellement.

Un développeur senior propose de commencer par des tests E2E (Selenium/Cypress) pour tous les parcours critiques.`,
    question: `Quelle stratégie de test est la plus rigoureuse, efficace et maintenable ?`,
    options: [
      { id: "a", text: `Les tests E2E sont la meilleure stratégie. Ils couvrent tout "comme un utilisateur" avec le minimum de tests. C'est le meilleur retour sur investissement.` },
      { id: "b", text: `Aucune de ces réponses.` },
      { id: "c", text: `Pyramide de tests : large base de tests unitaires pour les règles métier (calculs financiers), couche intermédiaire de tests d'intégration (API + BDD), et fine couche de tests E2E pour les parcours les plus critiques. TDD pour les calculs financiers (test d'abord, implémentation ensuite).` },
      { id: "d", text: `Uniquement des tests unitaires avec 90% de couverture. Ils sont rapides, fiables et garantissent le bon fonctionnement à tous les niveaux.` },
      { id: "e", text: `Externaliser les tests à une équipe QA dédiée. Les développeurs doivent se concentrer sur le code.` }
    ],
    correctAnswers: ["c"],
    analysis: `La pyramide de tests (~70% unitaires, ~20% intégration, ~10% E2E) optimise le rapport coût/valeur. Le TDD est parfaitement adapté aux calculs financiers (entrées/sorties clairement définies, exigences réglementaires). Les tests E2E seuls sont l'anti-pattern "ice cream cone" : coûteux, lents, fragiles, feedback imprécis.`
  },
  {
    id: 16,
    type: "single",
    context: `En tant qu'ingénieur mobile au MTNMA, vous développez une application pour les agents administratifs en déplacement : consultation hors-ligne, photos géolocalisées, signature électronique, synchronisation. L'application doit fonctionner sur Android et iOS. L'équipe a des compétences JS/TS et Dart. Délai : 6 mois.

Propositions : React Native, Flutter, ou développement natif (Kotlin/Swift).`,
    question: `Quelle analyse évalue le plus correctement les options technologiques pour ce contexte ?`,
    options: [
      { id: "a", text: `React Native est le meilleur choix grâce aux compétences JavaScript de l'équipe. Les bibliothèques communautaires couvrent caméra, GPS et stockage.` },
      { id: "b", text: `Le développement natif (Kotlin/Swift) est la seule option viable pour l'accès aux APIs système.` },
      { id: "c", text: `Flutter est optimal : performances proches du natif, compétences Dart dans l'équipe, plugins officiels pour caméra/GPS/stockage, et platform channels pour la signature électronique.` },
      { id: "d", text: `Aucune des réponses proposées.` },
      { id: "e", text: `Développer une Progressive Web App (PWA). Les PWA fonctionnent hors-ligne via Service Workers et ne nécessitent pas de publication sur les stores.` }
    ],
    correctAnswers: ["d"],
    analysis: `Chaque option simplifie excessivement :
- A : Dépendance aux bibliothèques tierces non auditées pour la signature cryptographique = risque de sécurité.
- B : Doublerait l'effort de développement (incompatible avec le délai de 6 mois).
- C : La plus proche d'une bonne réponse, mais minimise la complexité des platform channels pour la signature électronique (Keychain iOS, Keystore Android).
- E : PWA = accès limité au système de fichiers, pas de signature cryptographique native, contrôle limité de la caméra sur iOS.

L'approche experte : Flutter probablement le meilleur compromis, MAIS nécessite un PoC de 2-3 semaines pour valider les fonctionnalités critiques.`
  },
  {
    id: 17,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, vous concevez un pipeline CI/CD pour une application fullstack (Angular + Spring Boot + PostgreSQL) utilisée par 8 ministères. L'équipe de 6 développeurs pousse directement sur main. Les builds sont manuels depuis la machine d'un développeur senior.`,
    question: `Quelle architecture de pipeline CI/CD est la plus complète, sécurisée et professionnelle ?`,
    options: [
      { id: "a", text: `Un webhook Git qui déclenche un git pull + build + restart sur le serveur de production à chaque push sur main.` },
      { id: "b", text: `Aucune des réponses proposées.` },
      { id: "c", text: `Pipeline multi-étapes : (1) Push sur branche de fonctionnalité → linting + tests unitaires + SAST en parallèle. (2) Merge request → tests d'intégration + build des artefacts + scan de vulnérabilités des dépendances. MR fusionnable seulement si tout passe + revue de code approuvée. (3) Fusion dans develop → déploiement auto en staging. (4) Tag de release → tests E2E + déploiement progressif (canary/blue-green) en production. Secrets gérés via coffre-fort.` },
      { id: "d", text: `Jenkins avec deux étapes : build + tests unitaires à chaque push, puis déploiement manuel via un bouton "Deploy" après validation du chef de projet.` },
      { id: "e", text: `Trunk-based development : tous les développeurs poussent sur main avec feature flags. La pipeline déploie automatiquement en production si les tests passent.` }
    ],
    correctAnswers: ["c"],
    analysis: `L'option C décrit un pipeline complet, progressif et sécurisé : feedback rapide (linting/tests à chaque push), quality gates multiples (auto + revue humaine), scans de sécurité automatisés (SAST + vulnérabilités), déploiement progressif (canary/blue-green pour rollback rapide), et gestion des secrets.`
  },
  {
    id: 18,
    type: "multiple",
    context: `En tant qu'ingénieur au MTNMA, vous optimisez une API Django pour un portail de services administratifs. Temps de réponse : 5-10 secondes. Django Debug Toolbar révèle :

1. Page "Liste des demandes" : 101 requêtes SQL pour 50 demandes (problème N+1).
2. Page "Statistiques globales" : agrégations complexes sur des millions de lignes à chaque chargement.
3. L'API sérialise tous les champs avec des relations imbriquées profondes inutiles.`,
    question: `Lesquelles des stratégies suivantes identifient correctement les problèmes et proposent les solutions appropriées ?`,
    options: [
      { id: "a", text: `Migrer de Django vers FastAPI ou Express, car Django est intrinsèquement lent et inadapté au fort trafic.` },
      { id: "b", text: `Résoudre le N+1 avec select_related() et prefetch_related() (101 requêtes → 2-3). Créer des serializers dédiés avec uniquement les champs nécessaires pour la vue liste.` },
      { id: "c", text: `Cache à plusieurs niveaux pour les statistiques : Redis avec TTL approprié et/ou vues matérialisées PostgreSQL. Ajouter des index ciblés sur les colonnes des clauses WHERE et GROUP BY.` },
      { id: "d", text: `Ajouter plus de RAM et de CPU au serveur. Les performances web sont principalement limitées par le matériel.` },
      { id: "e", text: `Aucune de ces réponses.` }
    ],
    correctAnswers: ["b", "c"],
    analysis: `Options B et C sont correctes :
- B : Le problème N+1 est résolvable avec les outils natifs de Django. La réduction de 101 à 2-3 requêtes a un impact immédiat et dramatique.
- C : Pour les agrégations lourdes, le caching (Redis) et les vues matérialisées PostgreSQL offrent des temps de lecture quasi-instantanés.
"Jeter du matériel sur le problème" (D) ne réduit pas le nombre de requêtes SQL.`
  },
  {
    id: 19,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, vous concevez un système de workflow pour la validation des demandes administratives. Processus : citoyen → agent → chef de service → directeur → émission du document.

Le code actuel utilise une colonne status VARCHAR et 15+ conditions if/elif dans le contrôleur pour gérer les transitions. Pas d'historique, pas de vérification de permissions, pas de transaction.`,
    question: `Quelle analyse identifie le plus précisément les problèmes et propose l'architecture la plus robuste ?`,
    options: [
      { id: "a", text: `Le code manque de lisibilité. Il suffit de refactoriser en switch/case ou match (Python 3.10+).` },
      { id: "b", text: `Aucune des réponses proposées.` },
      { id: "c", text: `Quatre problèmes critiques : (1) Absence de State Machine → transitions fragiles. Implémenter une machine à états (ex: django-fsm). (2) Absence d'historique des transitions → table d'audit (qui, quand, ancien/nouveau statut, commentaire). (3) Absence de vérification des permissions par rôle. (4) Absence de transaction → incohérence possible.` },
      { id: "d", text: `Le problème est le type VARCHAR pour le statut. Il faut utiliser ENUM ou IntegerField avec choices.` },
      { id: "e", text: `Il faut remplacer par un moteur de workflow externe (Camunda, Activiti). Un moteur maison est toujours une erreur.` }
    ],
    correctAnswers: ["c"],
    analysis: `L'option C identifie les 4 problèmes : State Machine pour formaliser les transitions, audit trail pour la conformité gouvernementale, contrôle d'accès par rôle (un agent ne peut pas "approuver"), et transaction pour l'intégrité. Le moteur BPM externe (option E) est une sur-ingénierie pour un workflow linéaire à 5-7 étapes.`
  },
  {
    id: 20,
    type: "single",
    context: `En tant qu'ingénieur au MTNMA, vous concevez un système d'interopérabilité entre les administrations mauritaniennes (état civil, impôts, douanes, éducation). Technologies hétérogènes (Java, PHP, .NET), formats différents.

Exigences : pas de modification des systèmes internes, principe "Dites-le nous une fois", échanges tracés/sécurisés, résilience (panne d'un ministère ≠ blocage des autres).

Un développeur propose des connexions point-à-point directes entre chaque paire de ministères via des APIs REST.`,
    question: `Quelle analyse évalue le plus correctement la proposition et recommande l'architecture la plus adaptée ?`,
    options: [
      { id: "a", text: `Les connexions point-à-point sont simples et performantes. Chaque ministère contrôle ses APIs. Il suffit d'un standard OpenAPI/Swagger commun.` },
      { id: "b", text: `Forcer tous les ministères à migrer vers une base de données centralisée unique. Cela élimine le besoin d'APIs.` },
      { id: "c", text: `Aucune des réponses proposées.` },
      { id: "d", text: `Mettre en place un ESB/plateforme d'intégration (API Gateway + Message Broker) comme hub central. Chaque ministère ne communique qu'avec le hub. Le hub assure : (1) médiation et transformation des formats, (2) orchestration des flux, (3) sécurité centralisée (OAuth/OIDC, TLS), (4) monitoring et traçabilité, (5) résilience via files d'attente (RabbitMQ/Kafka) pour les communications asynchrones.` },
      { id: "e", text: `Adopter GraphQL Federation : chaque ministère expose un sous-graphe et un gateway central fédère le tout.` }
    ],
    correctAnswers: ["d"],
    analysis: `Le hub ESB/API Gateway réduit les connexions de N×(N-1)/2 à N. Pour 10 ministères : de 45 liens bilatéraux à 10 liens avec le hub. La résilience est assurée par les files d'attente (si un ministère est en panne, les messages sont délivrés ultérieurement). GraphQL Federation (option E) nécessiterait que chaque ministère modifie ses systèmes (violation de l'exigence 1).`
  }
];

export default questions;
