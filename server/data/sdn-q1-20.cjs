module.exports = [
  {
    type: 'single',
    order: 1,
    context: `En tant qu'ingénieur en développement des systèmes numériques au Ministère de la Transformation Numérique et de la Modernisation de l'Administration (MTNMA), vous participez à la conception d'un portail citoyen permettant aux usagers d'effectuer des démarches administratives en ligne. Le portail doit être accessible en arabe et en français, fonctionner sur des connexions à faible débit (zones rurales), et être utilisable sur des smartphones d'entrée de gamme.

L'équipe produit a défini la user story suivante : "En tant que citoyen, je veux soumettre une demande de document administratif en ligne pour éviter de me déplacer."

L'équipe backend a développé une API REST complète. L'équipe UX/UI a fourni des maquettes montrant un formulaire en plusieurs étapes (wizard) avec téléversement de pièces justificatives.

Le développeur front-end junior propose l'architecture suivante : une Single Page Application (SPA) React avec un state management global via Redux, chargement de toutes les étapes du formulaire au démarrage, et stockage des fichiers téléversés en base64 dans le store Redux en attendant la soumission finale.

Conformément à votre fiche de poste qui stipule que vous devez maîtriser les "frameworks modernes" et l'"architecture logicielle et design patterns", vous devez évaluer cette proposition.`,
    question: `Parmi les actions suivantes, laquelle représente l'évaluation technique la plus rigoureuse de cette architecture proposée ?`,
    analysis: `La question évalue la capacité du candidat à identifier plusieurs failles architecturales critiques dans une proposition qui semble raisonnable en surface. Le contexte impose des contraintes fortes (faible débit, appareils d'entrée de gamme, fichiers volumineux) qui rendent l'architecture proposée problématique à plusieurs niveaux.

La bonne réponse est "Aucune des réponses proposées" car chaque option présente des failles significatives ou ne traite que partiellement les problèmes identifiés.

Les problèmes fondamentaux de l'architecture proposée sont :
1. Le stockage de fichiers en base64 dans Redux est catastrophique pour la mémoire. L'encodage base64 augmente la taille des fichiers de ~33%, et stocker ces données dans le state global de Redux signifie qu'elles restent en mémoire JavaScript, ce qui saturera rapidement la RAM limitée des smartphones d'entrée de gamme.
2. Le chargement complet du formulaire au démarrage est un anti-pattern pour les connexions lentes. Le Time-to-Interactive (TTI) sera excessivement long, conduisant à un taux d'abandon élevé.
3. L'absence de persistance locale signifie que si l'utilisateur perd sa connexion ou ferme accidentellement le navigateur, tout le travail est perdu.

L'approche experte consisterait à :
- Implémenter un chargement progressif (lazy loading) des étapes du formulaire avec du code splitting.
- Utiliser l'API FormData et envoyer les fichiers directement au serveur via des uploads progressifs (chunked upload) au lieu de les stocker en mémoire.
- Persister l'état du formulaire dans IndexedDB ou localStorage pour permettre la reprise en cas de déconnexion.
- Envisager une approche hybride (SSR pour le rendu initial, hydratation côté client pour l'interactivité) pour optimiser le TTI.
- Implémenter un Service Worker pour permettre la soumission hors-ligne avec synchronisation ultérieure.

Aucune des options proposées ne décrit cette approche complète.`,
    options: [
      { letter: 'a', text: `Accepter l'architecture proposée car React et Redux sont des technologies modernes et éprouvées. Le chargement initial complet garantit une navigation fluide entre les étapes du formulaire, et le stockage en base64 dans Redux simplifie la gestion des fichiers.`, correct: false },
      { letter: 'b', text: `Rejeter l'ensemble de l'architecture React/Redux et proposer un rendu côté serveur (SSR) pur avec des formulaires HTML traditionnels. Cela garantit la compatibilité maximale avec les appareils anciens et les connexions lentes, car aucun JavaScript n'est nécessaire côté client.`, correct: false },
      { letter: 'c', text: `Proposer de remplacer Redux par l'API Context de React, qui est plus légère. Conserver le reste de l'architecture, y compris le stockage des fichiers en base64 dans le state global, car Context consomme moins de mémoire que Redux.`, correct: false },
      { letter: 'd', text: `Aucune des réponses proposées.`, correct: true },
      { letter: 'e', text: `Approuver l'utilisation de React mais proposer de migrer vers Next.js pour bénéficier du Server-Side Rendering (SSR), ce qui résout tous les problèmes de performance sur les appareils d'entrée de gamme et les connexions lentes.`, correct: false }
    ]
  },
  {
    type: 'multiple',
    order: 2,
    context: `En tant qu'ingénieur fullstack au MTNMA, vous êtes chargé de concevoir l'architecture d'une plateforme de gestion des correspondances officielles entre les ministères. Cette plateforme doit gérer un volume quotidien de ~500 correspondances, supporter la recherche plein texte sur des documents numérisés (OCR), envoyer des notifications en temps réel aux destinataires, et maintenir un historique complet et auditable de chaque correspondance. L'équipe a des compétences en JavaScript/TypeScript (Node.js, React) et en Python (Django).

L'architecte précédent a proposé une architecture monolithique avec Django, en utilisant Celery pour les tâches asynchrones et PostgreSQL comme unique base de données. Un autre développeur senior propose de tout migrer vers une architecture microservices avec Node.js, en argumentant que c'est "plus moderne et plus scalable".`,
    question: `Parmi les affirmations suivantes, lesquelles représentent avec précision les compromis architecturaux et la recommandation la plus adaptée pour ce contexte spécifique ?`,
    analysis: `Le choix d'une architecture doit être guidé par les besoins réels et les contraintes du projet, et non par les tendances technologiques. Pour un volume de 500 correspondances/jour, une architecture simple mais bien structurée est nettement supérieure à une architecture distribuée complexe.

L'architecture monolithique modulaire (option D) est le meilleur compromis car :
- Elle offre la simplicité opérationnelle d'un monolithe (un seul déploiement, une seule base de données, débogage simplifié).
- Elle impose une discipline architecturale via des frontières de modules claires et des contrats d'interface, ce qui facilite la maintenance et l'évolution.
- Elle préserve l'option de migrer vers des microservices si et seulement si un besoin réel de scalabilité indépendante émerge (principe YAGNI - "You Ain't Gonna Need It").
- Le volume de 500 correspondances/jour est largement gérable par un monolithe bien conçu.

L'option B est partiellement correcte dans son analyse des risques, mais une architecture monolithique modulaire bien conçue atténue ces risques sans nécessiter de migration vers les microservices.`,
    options: [
      { letter: 'a', text: `L'architecture microservices avec Node.js est clairement supérieure car elle permet de scaler indépendamment chaque fonctionnalité (correspondances, notifications, OCR). De plus, Node.js est intrinsèquement plus performant que Django pour les applications en temps réel grâce à son modèle d'événements non-bloquant.

Incorrect. Cette affirmation simplifie excessivement les avantages des microservices et ignore leurs coûts opérationnels considérables (orchestration, monitoring distribué, gestion de la cohérence des données). Pour un volume de 500 correspondances/jour, la complexité des microservices est largement disproportionnée par rapport aux besoins.`, correct: false },
      { letter: 'b', text: `L'architecture monolithique Django avec Celery est un choix raisonnable pour le volume actuel. Cependant, elle présente des risques à long terme car le couplage fort entre les modules rendra difficile l'évolution indépendante des fonctionnalités et pourrait créer des goulots d'étranglement lors de la montée en charge.`, correct: true },
      { letter: 'c', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'd', text: `Une architecture monolithique modulaire ("modular monolith") constitue le meilleur compromis. Elle structure le code en modules fortement découplés (correspondances, notifications, OCR, audit) avec des interfaces bien définies, tout en évitant la complexité opérationnelle des microservices. Cette approche préserve la possibilité d'extraire un module en microservice si un besoin de scalabilité spécifique se présente à l'avenir.`, correct: true },
      { letter: 'e', text: `Il faut adopter une architecture event-driven complète avec Apache Kafka comme bus de messages central, même pour un volume de 500 correspondances/jour. Cela garantit la scalabilité future et le découplage total entre les services dès le premier jour.

Incorrect. Apache Kafka est un outil puissant mais largement surdimensionné pour ce volume. Sa complexité opérationnelle (gestion des partitions, maintenance du cluster, monitoring) dépasse de loin les besoins du projet. C'est un cas classique de sur-ingénierie.`, correct: false }
    ]
  },
  {
    type: 'multiple',
    order: 3,
    context: `En tant qu'ingénieur front-end au MTNMA, vous développez une application React pour la gestion des ressources humaines de la fonction publique. L'application affiche un tableau de bord complexe avec plusieurs composants interdépendants : une liste paginée de 10 000+ fonctionnaires, des graphiques statistiques dynamiques, et des filtres avancés. Les utilisateurs signalent que l'interface devient extrêmement lente après quelques minutes d'utilisation, particulièrement lors de l'application de filtres ou du changement de page. Votre analyse avec React DevTools révèle que :

1. À chaque changement de filtre, l'ensemble du tableau de bord (y compris les graphiques non affectés) se re-rend complètement.
2. La liste de fonctionnaires crée un nouveau tableau d'objets à chaque rendu via une transformation \`.map().filter()\` dans le composant.
3. Chaque ligne du tableau passe une fonction de callback inline \`onClick={() => handleSelect(id)}\` comme prop.`,
    question: `Face à ce diagnostic, quelle(s) stratégie(s) d'optimisation parmi les suivantes représente(nt) l'approche la plus rigoureuse et complète pour résoudre ces problèmes de performance ?`,
    analysis: `Cette question teste la capacité du candidat à diagnostiquer des problèmes de performance spécifiques dans une application React et à appliquer les solutions appropriées à chaque cause identifiée. Un expert doit comprendre la mécanique de rendu de React et savoir quand et comment utiliser les outils d'optimisation (mémoïsation, virtualisation, gestion d'état granulaire).

Les trois réponses correctes adressent chacune une cause distincte identifiée dans le diagnostic :

Option B (useMemo/useCallback/React.memo) : Résout les problèmes 2 et 3. \`useMemo\` stabilise la référence du tableau transformé, \`useCallback\` stabilise les callbacks, et \`React.memo\` peut ensuite efficacement empêcher les re-rendus inutiles des composants enfants. C'est l'application correcte et ciblée de la mémoïsation.

Option D (Gestion d'état granulaire) : Résout le problème 1. En découplant les états, un changement de filtre ne déclenche le re-rendu que des composants qui dépendent de l'état des filtres, et non de ceux qui dépendent d'autres états (comme les graphiques). C'est une correction architecturale fondamentale.

Option E (Virtualisation) : C'est une optimisation essentielle pour les listes de grande taille. Rendre 10 000+ lignes dans le DOM est intrinsèquement lent, indépendamment de la qualité de la gestion d'état. La virtualisation garantit que seules les lignes visibles sont effectivement présentes dans le DOM.`,
    options: [
      { letter: 'a', text: `Appliquer systématiquement \`React.memo\` à tous les composants de l'application sans discrimination. Cela garantit qu'aucun composant ne se re-rend inutilement, résolvant ainsi tous les problèmes de performance identifiés.

Incorrect. L'application aveugle de \`React.memo\` est une anti-pattern. La comparaison superficielle des props a un coût, et si les props changent fréquemment (ce qui est le cas ici avec les callbacks inline et les tableaux recréés), \`React.memo\` n'apporte aucun bénéfice et ajoute même une surcharge. Il faut d'abord stabiliser les références des props.`, correct: false },
      { letter: 'b', text: `Utiliser \`useMemo\` pour mémoriser le résultat des transformations de données (\`.map().filter()\`) afin d'éviter de recalculer et recréer le tableau à chaque rendu. Utiliser \`useCallback\` pour stabiliser les références des fonctions de callback passées comme props aux composants enfants, puis envelopper les composants enfants avec \`React.memo\` pour qu'ils ne se re-rendent que lorsque leurs props changent réellement.`, correct: true },
      { letter: 'c', text: `Migrer immédiatement l'ensemble de l'application de React vers Svelte ou SolidJS, qui n'utilisent pas de Virtual DOM et offrent de meilleures performances par défaut. C'est la seule solution durable pour une application de cette complexité.`, correct: false },
      { letter: 'd', text: `Restructurer la gestion de l'état en séparant les états des filtres, de la liste et des graphiques dans des contextes React distincts ou en utilisant des sélecteurs granulaires (ex: avec Zustand ou Redux Toolkit \`createSelector\`) pour que chaque composant ne souscrive qu'aux données dont il dépend, limitant ainsi la portée des re-rendus aux composants réellement affectés par un changement d'état.`, correct: true },
      { letter: 'e', text: `Implémenter la virtualisation de la liste (ex: avec \`react-window\` ou \`react-virtuoso\`) pour ne rendre dans le DOM que les lignes visibles à l'écran, réduisant drastiquement le nombre de nœuds DOM et la charge de rendu, en particulier pour une liste de 10 000+ éléments.`, correct: true },
      { letter: 'f', text: `Aucune de ces réponses.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 4,
    context: `En tant qu'ingénieur back-end au MTNMA, vous concevez une API REST pour un système de gestion des actes d'état civil (naissances, mariages, décès) destiné à être utilisé par toutes les communes de Mauritanie. L'API doit supporter une montée en charge progressive (de 50 à 500 communes connectées), garantir la cohérence des données, et permettre l'intégration future avec d'autres systèmes gouvernementaux.

Un développeur junior propose la conception suivante pour l'endpoint de création d'un acte de naissance :

\`\`\`
POST /api/createBirthCertificate
Body: {
  "father_name": "...",
  "mother_name": "...",
  "child_name": "...",
  "birth_date": "15/03/2025",
  "commune_id": 42,
  "registrar_id": 7,
  "attachments": ["base64_encoded_scan_1", "base64_encoded_scan_2"]
}
Réponse 200: { "status": "success", "certificate_id": 12345 }
Réponse 200: { "status": "error", "message": "Duplicate entry" }
\`\`\``,
    question: `Parmi les évaluations suivantes, laquelle identifie avec le plus de précision et d'exhaustivité les problèmes de conception de cette API et les corrections nécessaires ?`,
    analysis: `Cette question évalue la capacité du candidat à effectuer une revue de conception d'API REST complète et à identifier des problèmes à plusieurs niveaux : conventions de nommage, sémantique HTTP, gestion des données binaires, et robustesse face aux conditions réseau réelles.

L'option D est la réponse la plus complète et correcte car elle identifie tous les problèmes majeurs :

1. Convention de nommage REST : Les URLs doivent représenter des ressources (noms) et non des actions (verbes). \`POST /api/birth-certificates\` est correct car le verbe HTTP POST indique déjà l'action de création.

2. Codes HTTP sémantiques : Retourner 200 pour toutes les réponses (succès et erreur) est un anti-pattern grave. Les clients doivent pouvoir se baser sur les codes HTTP pour déterminer le résultat (201 Created, 400 Bad Request, 409 Conflict, 422 Unprocessable Entity, etc.).

3. Gestion des fichiers : L'envoi de fichiers encodés en base64 dans le corps JSON augmente la taille de 33% et charge tout en mémoire. Pour une API gouvernementale traitant des scans de documents, un endpoint de téléversement séparé avec streaming est indispensable.

4. Idempotence : Dans un contexte de connectivité instable (communes rurales), les requêtes peuvent être retentées. Sans mécanisme d'idempotence (ex: header \`Idempotency-Key\`), un retry peut créer un doublon d'acte de naissance, ce qui est une erreur grave dans un registre d'état civil.

5. Format de date : ISO 8601 est le standard international et évite toute ambiguïté.`,
    options: [
      { letter: 'a', text: `L'API est globalement bien conçue. Le seul problème est le format de date qui devrait utiliser ISO 8601 (YYYY-MM-DD) au lieu du format DD/MM/YYYY pour éviter les ambiguïtés. Le reste de la conception est acceptable.`, correct: false },
      { letter: 'b', text: `Le problème principal est l'envoi des pièces jointes en base64 dans le corps JSON. Il faut utiliser un envoi \`multipart/form-data\` pour les fichiers et un endpoint séparé pour les métadonnées. Le reste de la conception est correcte.`, correct: false },
      { letter: 'c', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'd', text: `L'URL de l'endpoint viole les conventions REST en utilisant un verbe ("create"). Il faut renommer en \`POST /api/birth-certificates\`. Le format de date doit être ISO 8601. Les codes HTTP doivent être sémantiquement corrects (201 Created pour le succès, 409 Conflict pour les doublons, pas 200 pour tout). Les pièces jointes en base64 surchargent la mémoire et doivent être envoyées via un endpoint de téléversement séparé. Enfin, l'API doit implémenter l'idempotence via une clé d'idempotence pour éviter les doublons en cas de retry réseau.`, correct: true },
      { letter: 'e', text: `Il faut migrer l'API de REST vers GraphQL pour permettre aux communes de ne récupérer que les champs dont elles ont besoin, réduisant ainsi la bande passante consommée sur les connexions lentes.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 5,
    context: `En tant qu'ingénieur fullstack au MTNMA, vous travaillez sur un système de gestion des rendez-vous administratifs en ligne. Le système permet aux citoyens de réserver des créneaux dans différentes administrations. L'architecture actuelle utilise un frontend Angular, un backend Node.js avec Express, et une base de données PostgreSQL. Le système est soumis à un problème récurrent : lors de périodes de forte affluence (ex: début de mois, ouverture de nouveaux créneaux), plusieurs citoyens réservent simultanément le même créneau, créant des doubles réservations.

Le code actuel du backend pour la réservation est le suivant :

\`\`\`javascript
app.post('/api/reservations', async (req, res) => {
  const { slotId, citizenId } = req.body;
  
  // Étape 1 : Vérifier si le créneau est disponible
  const slot = await db.query('SELECT * FROM slots WHERE id = $1 AND status = $2', [slotId, 'available']);
  
  if (slot.rows.length === 0) {
    return res.status(409).json({ error: 'Créneau non disponible' });
  }
  
  // Étape 2 : Marquer le créneau comme réservé
  await db.query('UPDATE slots SET status = $1, citizen_id = $2 WHERE id = $3', ['reserved', citizenId, slotId]);
  
  // Étape 3 : Créer la réservation
  await db.query('INSERT INTO reservations (slot_id, citizen_id, created_at) VALUES ($1, $2, NOW())', [slotId, citizenId]);
  
  res.status(201).json({ message: 'Réservation confirmée' });
});
\`\`\``,
    question: `Parmi les analyses et corrections suivantes, laquelle identifie avec le plus de précision la cause racine du problème et propose la solution architecturale la plus robuste ?`,
    analysis: `Cette question évalue la compréhension approfondie des problèmes de concurrence dans les applications web, un sujet fondamental pour tout ingénieur fullstack. La race condition "check-then-act" est l'un des bugs les plus courants et les plus dangereux dans les systèmes transactionnels.

L'option B est la réponse correcte car elle identifie précisément la cause racine et propose la solution la plus élégante et performante :

Le problème est une race condition "check-then-act" : deux requêtes concurrentes peuvent toutes les deux lire le créneau comme "available" (étape 1) avant que l'une d'elles ne le marque comme "reserved" (étape 2). L'UPDATE atomique conditionnel (\`UPDATE ... WHERE status = 'available' RETURNING *\`) transforme les deux opérations (vérification + mise à jour) en une seule opération atomique au niveau de la base de données.

Analyse des distracteurs :

Option C (Transactions) : Une transaction SQL standard avec le niveau d'isolation par défaut (READ COMMITTED) ne résout PAS ce problème. Les deux transactions peuvent toujours lire le créneau comme "available" avant que l'une ne le modifie. Il faudrait utiliser un niveau d'isolation SERIALIZABLE ou un verrouillage explicite (\`SELECT ... FOR UPDATE\`), ce qui n'est pas ce que l'option propose. L'option est donc trompeuse car elle donne une fausse impression de sécurité.

Option D (File d'attente) : Bien que techniquement fonctionnelle, cette solution est une sur-ingénierie massive pour un problème résolvable par une simple requête SQL atomique. Elle introduit une dépendance externe (broker de messages), une complexité opérationnelle, et une latence inutile.`,
    options: [
      { letter: 'a', text: `Le problème est que le serveur Node.js est mono-thread et ne peut pas gérer les requêtes concurrentes. La solution est de migrer vers un framework multi-thread comme Spring Boot (Java) qui peut traiter plusieurs requêtes en parallèle sans conflit.

Incorrect. Cette affirmation révèle une incompréhension fondamentale. Node.js gère parfaitement la concurrence via son event loop et les I/O non-bloquantes. Le problème n'est pas la concurrence des requêtes côté serveur, mais la concurrence d'accès aux données côté base de données. Ce même bug existerait avec n'importe quel framework dans n'importe quel langage.`, correct: false },
      { letter: 'b', text: `La cause racine est une condition de concurrence (race condition) classique de type "check-then-act". Entre l'étape 1 (SELECT) et l'étape 2 (UPDATE), un autre processus peut avoir réservé le même créneau. La solution consiste à utiliser une clause SQL atomique : \`UPDATE slots SET status = 'reserved', citizen_id = $1 WHERE id = $2 AND status = 'available' RETURNING *\`, puis vérifier si une ligne a été affectée. Cette opération est atomique au niveau de la base de données et élimine la race condition.`, correct: true },
      { letter: 'c', text: `Le problème est l'absence de transaction SQL. Il suffit d'envelopper les trois requêtes dans un \`BEGIN...COMMIT\` pour garantir l'atomicité des opérations et empêcher les doubles réservations.`, correct: false },
      { letter: 'd', text: `La solution est d'implémenter un système de file d'attente (ex: RabbitMQ, Redis Queue) pour sérialiser toutes les demandes de réservation. Chaque requête est mise en file d'attente et traitée séquentiellement, éliminant ainsi toute possibilité de conflit.`, correct: false },
      { letter: 'e', text: `Aucune des réponses proposées.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 6,
    context: `En tant qu'ingénieur en développement au MTNMA, vous êtes chargé de moderniser un système legacy de gestion du courrier administratif. L'application existante est un monolithe Java/JSP déployé sur un serveur Tomcat unique, avec une base de données Oracle. Le système gère le suivi de ~2000 courriers/jour et est utilisé par 15 ministères. La direction souhaite une modernisation progressive sans interruption de service.

Un consultant externe propose le plan de migration suivant :
1. Réécrire complètement l'application en microservices Node.js en 18 mois.
2. Migrer la base Oracle vers MongoDB pour plus de flexibilité.
3. Déployer sur Kubernetes dès le premier sprint.
4. Basculer l'ensemble des utilisateurs vers le nouveau système en un seul "big bang" à la fin du projet.`,
    question: `Parmi les évaluations suivantes, laquelle représente l'analyse la plus rigoureuse de ce plan de migration et la recommandation la plus professionnelle ?`,
    analysis: `Cette question évalue la capacité du candidat à évaluer un plan de migration complexe et à identifier les risques techniques et organisationnels majeurs. Un expert doit reconnaître les anti-patterns classiques de modernisation et proposer une approche pragmatique et à moindre risque.

L'option D est la réponse correcte car elle démontre une compréhension mature des stratégies de modernisation d'applications legacy :

1. Patron "Strangler Fig" : C'est la stratégie de migration recommandée par l'industrie pour les systèmes en production. Elle permet de moderniser progressivement tout en maintenant le système existant fonctionnel. Elle réduit les risques car chaque module migré peut être validé indépendamment.

2. Choix de la base de données : La migration d'une base relationnelle transactionnelle (Oracle) vers une base documentaire (MongoDB) est un anti-pattern pour des données fondamentalement relationnelles (courriers, workflow avec statuts, relations entre entités, audit trail). Les propriétés ACID d'une base relationnelle sont essentielles pour un système de suivi de correspondance où la cohérence des données est critique.

3. Kubernetes : C'est un outil puissant mais qui introduit une complexité opérationnelle considérable. Pour un premier déploiement, des conteneurs Docker avec Docker Compose ou un simple orchestrateur suffisent. Kubernetes ne devrait être envisagé que lorsque les besoins de scalabilité, d'auto-healing ou de déploiement multi-cluster le justifient réellement.

4. Big bang vs. migration progressive : Le basculement "big bang" est l'une des stratégies les plus risquées en génie logiciel. Pour un système utilisé par 15 ministères, un déploiement progressif (canary release, feature flags) est indispensable.`,
    options: [
      { letter: 'a', text: `Le plan est solide et ambitieux. La réécriture complète est la seule façon de se débarrasser de la dette technique accumulée. MongoDB est un choix judicieux car les documents JSON sont plus flexibles que les tables relationnelles pour stocker des courriers, et Kubernetes garantit la scalabilité.`, correct: false },
      { letter: 'b', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'c', text: `Le plan est globalement correct, mais le délai de 18 mois est trop optimiste. Il faut prévoir 24 à 30 mois pour une réécriture complète, et commencer par la migration de la base de données vers MongoDB avant de réécrire l'application.`, correct: false },
      { letter: 'd', text: `Proposer une approche incrémentale inspirée du patron "Strangler Fig" : identifier les modules les moins couplés du monolithe, les extraire un par un en nouveaux services, et rediriger progressivement le trafic vers les nouveaux services via un reverse proxy ou une API Gateway. Conserver PostgreSQL (ou l'Oracle existant) pour les données relationnelles transactionnelles (courriers, workflow, audit) et évaluer le besoin d'une base NoSQL uniquement pour des cas d'usage spécifiques (ex: stockage de documents, recherche plein texte). Déployer d'abord dans des conteneurs Docker simples avant d'évaluer le besoin réel de Kubernetes.`, correct: true },
      { letter: 'e', text: `Accepter la réécriture en microservices mais exiger l'utilisation de Spring Boot (Java) plutôt que Node.js. L'équipe a déjà des compétences Java, et Spring Boot est plus adapté aux applications d'entreprise que Node.js.`, correct: false }
    ]
  },
  {
    type: 'multiple',
    order: 7,
    context: `En tant qu'ingénieur front-end au MTNMA, vous développez un portail web de services administratifs en ligne. Le portail doit être bilingue (arabe et français) et accessible conformément aux normes WCAG 2.1 niveau AA. L'équipe a choisi Vue.js 3 avec la Composition API.

Un développeur junior a implémenté l'internationalisation (i18n) de la manière suivante :
- Les traductions sont codées en dur dans les composants via des conditions ternaires : \`{{ lang === 'ar' ? 'مرحبا' : 'Bienvenue' }}\`.
- Le changement de langue recharge complètement la page.
- La direction du texte (RTL pour l'arabe, LTR pour le français) est gérée par un simple \`dir="rtl"\` sur le \`<body>\` sans adaptation du CSS.
- Les formulaires utilisent des attributs \`placeholder\` comme seul moyen d'étiquetage des champs.`,
    question: `Parmi les évaluations suivantes, lesquelles identifient correctement les problèmes et proposent des corrections professionnelles ?`,
    analysis: `Cette question évalue la capacité du candidat à identifier des problèmes transversaux dans une application web : internationalisation (i18n), localisation (l10n), bidirectionnalité (BiDi) et accessibilité (a11y). Ces compétences sont essentielles pour un portail gouvernemental bilingue arabe/français.

Les options B, C et D sont toutes correctes car elles adressent chacune un problème distinct et critique :

Option B : L'externalisation des traductions est une bonne pratique fondamentale. L'approche par conditions ternaires ne scale pas, rend le code illisible, et rend impossible la contribution de traducteurs non-développeurs.

Option C : Les propriétés CSS logiques sont la solution moderne pour gérer le RTL/LTR. Elles permettent d'écrire un seul ensemble de styles qui s'adapte automatiquement au sens de lecture, plutôt que de maintenir deux feuilles de style distinctes ou d'utiliser des surcharges fragiles.

Option D : L'accessibilité n'est pas optionnelle pour un service public. L'utilisation de \`placeholder\` comme étiquette est l'une des erreurs d'accessibilité les plus courantes et les plus impactantes. Un label visible et sémantiquement associé est indispensable.`,
    options: [
      { letter: 'a', text: `Aucune de ces réponses.`, correct: false },
      { letter: 'b', text: `L'utilisation de conditions ternaires pour les traductions rend le code non maintenable. Il faut adopter une bibliothèque d'internationalisation dédiée (ex: vue-i18n) qui externalise les traductions dans des fichiers JSON séparés par langue, permet le chargement dynamique des langues sans rechargement de page, et supporte le pluriel, les formats de date/nombre et l'interpolation.`, correct: true },
      { letter: 'c', text: `La gestion du RTL nécessite bien plus qu'un attribut \`dir\`. Il faut utiliser les propriétés CSS logiques (ex: \`margin-inline-start\` au lieu de \`margin-left\`, \`padding-inline-end\` au lieu de \`padding-right\`) pour que la mise en page s'adapte automatiquement au sens de lecture. De plus, certains éléments visuels (icônes directionnelles, progressions, tableaux) peuvent nécessiter une inversion explicite.`, correct: true },
      { letter: 'd', text: `L'utilisation de \`placeholder\` comme seul moyen d'étiquetage viole les normes d'accessibilité WCAG. Les placeholders disparaissent à la saisie, rendant le formulaire inutilisable pour les personnes utilisant des lecteurs d'écran ou ayant des déficiences cognitives. Chaque champ doit avoir un élément \`<label>\` visible et associé via l'attribut \`for\`/\`id\`, et les messages d'erreur doivent être liés au champ via \`aria-describedby\`.`, correct: true },
      { letter: 'e', text: `La solution consiste simplement à utiliser Google Translate intégré dans le navigateur pour gérer la traduction. Cela élimine le besoin de toute bibliothèque i18n et garantit une traduction à jour pour toutes les langues.

Incorrect. La traduction automatique par machine est totalement inadaptée pour un portail administratif officiel. Les traductions doivent être précises, validées juridiquement et culturellement appropriées. De plus, cette approche ne résout aucun des problèmes techniques (RTL, accessibilité, maintenabilité du code).`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 8,
    context: `En tant qu'ingénieur back-end au MTNMA, vous concevez un système d'authentification et d'autorisation pour une plateforme interministérielle. La plateforme centralise l'accès à plusieurs applications internes (gestion RH, budget, courrier, état civil). Chaque ministère a sa propre hiérarchie d'utilisateurs avec des rôles et permissions spécifiques. Les exigences sont :

1. Authentification unique (Single Sign-On) pour tous les services.
2. Gestion fine des autorisations (un directeur au ministère des Finances ne doit pas avoir les mêmes droits qu'un directeur au ministère de l'Éducation).
3. Support de l'authentification à deux facteurs (2FA) pour les rôles sensibles.
4. Capacité de révoquer immédiatement l'accès d'un utilisateur à l'ensemble des services.

Un développeur propose l'architecture suivante : chaque application gère sa propre authentification avec une base d'utilisateurs locale, des sessions stockées dans la base de données, et un mécanisme de synchronisation périodique des mots de passe entre les applications toutes les 24 heures.`,
    question: `Parmi les architectures suivantes, laquelle représente la conception la plus sécurisée, maintenable et conforme aux exigences ?`,
    analysis: `La bonne réponse est "Aucune des réponses proposées". Chaque option présente une architecture partiellement correcte mais contient une faille critique qui la rend inadaptée aux exigences complètes du scénario.

Option A : Le JWT avec validation locale est performant mais présente un problème critique pour l'exigence 4 (révocation immédiate). Si un JWT a une durée de vie de 15 minutes et est validé localement sans contacter l'IdP, un utilisateur révoqué conservera ses accès pendant 15 minutes maximum. Pour un contexte gouvernemental où la révocation immédiate est une exigence de sécurité, cette faille est inacceptable sans un mécanisme complémentaire (token blacklist, introspection, etc.).

Option B : LDAP est une solution éprouvée pour le stockage centralisé des identités, mais interroger le serveur LDAP à chaque requête crée un point de défaillance unique et un goulot d'étranglement de performance. De plus, LDAP seul ne fournit pas de SSO ni de 2FA de manière native.

Option D : Les sessions centralisées dans Redis offrent la révocation instantanée, mais ne constituent pas un véritable SSO et ne supportent pas nativement le 2FA. Le partage de sessions entre applications différentes est également complexe (problèmes de sérialisation, couplage fort) et ne scale pas bien avec de multiples applications hétérogènes.

Option E : Encoder toutes les permissions dans le JWT est une mauvaise pratique. Les tokens deviennent volumineux, les permissions périmées ne se reflètent pas tant que le token est valide, et cela viole le principe du moindre privilège (une application reçoit des informations d'autorisation qui ne la concernent pas).

L'architecture experte combinerait : un IdP basé sur OIDC pour le SSO et le 2FA, des access tokens JWT de courte durée pour la performance, un mécanisme d'introspection de token ou une token blacklist centralisée (dans Redis) pour la révocation immédiate, et un service d'autorisation séparé (ex: basé sur des policies comme OPA - Open Policy Agent) pour la gestion fine des permissions par ministère.`,
    options: [
      { letter: 'a', text: `Centraliser l'authentification avec un Identity Provider (IdP) basé sur le protocole OpenID Connect (OIDC). L'IdP émet des JWT (JSON Web Tokens) avec une durée de vie courte (ex: 15 minutes) contenant les informations de rôle et de ministère. Chaque application valide le JWT localement sans contacter l'IdP, garantissant des performances optimales. Les refresh tokens permettent d'obtenir de nouveaux access tokens sans re-authentification.`, correct: false },
      { letter: 'b', text: `Utiliser une solution LDAP (Lightweight Directory Access Protocol) centralisée pour stocker les utilisateurs et leurs rôles. Chaque application interroge le serveur LDAP à chaque requête pour vérifier les autorisations, garantissant une cohérence en temps réel des droits d'accès.`, correct: false },
      { letter: 'c', text: `Aucune des réponses proposées.`, correct: true },
      { letter: 'd', text: `Adopter une architecture basée sur des sessions centralisées stockées dans Redis. Toutes les applications partagent le même store de sessions. L'authentification se fait via un formulaire unique, et Redis permet une révocation instantanée en supprimant la session.`, correct: false },
      { letter: 'e', text: `Implémenter un système OAuth 2.0 complet où chaque ministère est un "Resource Server" indépendant et l'IdP central est un "Authorization Server". Les tokens JWT sont émis avec toutes les permissions de l'utilisateur pour tous les ministères afin de minimiser les appels au serveur d'autorisation.`, correct: false }
    ]
  },
  {
    type: 'multiple',
    order: 9,
    context: `En tant qu'ingénieur DevOps/Fullstack au MTNMA, vous êtes chargé de conteneuriser et déployer une application web composée de trois services : un frontend React, un backend Node.js/Express, et une base de données PostgreSQL. L'application est actuellement déployée manuellement sur un serveur unique. Le Dockerfile du backend, écrit par un développeur junior, est le suivant :

\`\`\`dockerfile
FROM node:20
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["node", "dist/server.js"]
\`\`\`

Le déploiement utilise un unique fichier \`docker-compose.yml\` avec les trois services. Le développeur a également configuré le service PostgreSQL avec les identifiants en dur :

\`\`\`yaml
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: admin123
      POSTGRES_USER: admin
\`\`\``,
    question: `Parmi les évaluations suivantes, lesquelles identifient correctement les problèmes et proposent des corrections conformes aux bonnes pratiques de conteneurisation et de sécurité ?`,
    analysis: `Cette question évalue les compétences DevOps du candidat, spécifiquement la conteneurisation avec Docker et la gestion des secrets. Un ingénieur Bac+5 doit maîtriser les bonnes pratiques de construction d'images Docker optimisées et la sécurité des déploiements conteneurisés.

Les options B et C sont toutes deux correctes car elles identifient des problèmes distincts et critiques :

Option B : Le Dockerfile original souffre de plusieurs problèmes :
- L'image \`node:20\` (basée sur Debian) fait ~1 Go. L'image Alpine fait ~150 Mo, ce qui accélère les déploiements et réduit la surface d'attaque.
- Le build multi-stage garantit que les outils de développement (compilateurs, devDependencies) ne sont pas présents dans l'image de production, réduisant encore la taille et la surface d'attaque.
- L'ordre des instructions \`COPY\` est crucial pour le cache : en copiant d'abord \`package*.json\`, Docker peut réutiliser la couche \`npm install\` tant que les dépendances ne changent pas, même si le code source change.
- \`npm ci\` est préférable à \`npm install\` en production car il utilise le \`package-lock.json\` exact, garantissant des builds reproductibles.

Option C : Les identifiants en dur dans un fichier de configuration sont un anti-pattern de sécurité majeur. En particulier, si le fichier \`docker-compose.yml\` est versionné dans Git, les identifiants sont exposés à quiconque a accès au dépôt, ce qui est inacceptable pour une application gouvernementale.

Option E est partiellement correcte (le health check est effectivement une bonne pratique), mais le qualifier comme "le seul problème" est faux.`,
    options: [
      { letter: 'a', text: `Le Dockerfile est correct et suit les bonnes pratiques. L'image \`node:20\` est le choix standard, et copier tout le répertoire garantit que rien ne manque pour le build.`, correct: false },
      { letter: 'b', text: `Le Dockerfile présente plusieurs problèmes d'optimisation. Il faut utiliser un build multi-stage : un premier stage avec \`node:20\` pour le build, puis un second stage avec \`node:20-alpine\` (image légère) contenant uniquement les artefacts de production et les dépendances de production (\`npm ci --only=production\`). Il faut également copier d'abord \`package.json\` et \`package-lock.json\` avant le code source pour exploiter le cache des couches Docker et éviter de réinstaller les dépendances à chaque changement de code. Un fichier \`.dockerignore\` doit exclure \`node_modules\`, \`.git\`, et les fichiers de tests.`, correct: true },
      { letter: 'c', text: `Les identifiants de la base de données en dur dans le \`docker-compose.yml\` sont une faille de sécurité critique, surtout si le fichier est versionné dans Git. Les secrets doivent être gérés via des variables d'environnement dans un fichier \`.env\` non versionné (ajouté au \`.gitignore\`), ou mieux encore via Docker Secrets ou un gestionnaire de secrets externe.`, correct: true },
      { letter: 'd', text: `Aucune de ces réponses.`, correct: false },
      { letter: 'e', text: `Le seul problème est l'absence d'un health check dans le \`docker-compose.yml\` pour le service PostgreSQL. Il faut ajouter un \`healthcheck\` et une dépendance \`depends_on\` avec \`condition: service_healthy\` pour s'assurer que le backend ne démarre pas avant que la base de données ne soit prête.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 10,
    context: `En tant qu'ingénieur back-end au MTNMA, vous développez un système de notification en temps réel pour une plateforme interministérielle. Le système doit envoyer des notifications aux utilisateurs connectés lorsque :
- Un courrier officiel leur est adressé.
- Une demande administrative qu'ils ont soumise change de statut.
- Un supérieur hiérarchique leur assigne une tâche.

L'équipe backend utilise Node.js avec Express. Un développeur propose d'implémenter le temps réel en faisant un appel API REST toutes les 5 secondes (polling) depuis le frontend pour vérifier les nouvelles notifications. Un autre développeur suggère d'utiliser des Server-Sent Events (SSE). Un troisième propose des WebSockets avec Socket.io.`,
    question: `Parmi les analyses suivantes, laquelle évalue le plus correctement les trois technologies proposées et recommande l'approche la plus adaptée à ce cas d'usage ?`,
    analysis: `Cette question évalue la capacité du candidat à choisir la technologie de communication en temps réel la plus adaptée à un cas d'usage spécifique, en évitant la sur-ingénierie et en comprenant les compromis entre complexité et fonctionnalité.

L'option D est la réponse correcte car elle démontre une compréhension nuancée des technologies de temps réel :

1. SSE est idéal pour la diffusion serveur-vers-client : Les notifications sont par nature un flux unidirectionnel (le serveur pousse des informations vers le client). SSE est conçu exactement pour ce cas d'usage. Utiliser WebSockets pour une communication unidirectionnelle revient à utiliser un marteau pour visser une vis.

2. Simplicité opérationnelle : SSE fonctionne sur HTTP standard, ce qui signifie qu'il traverse sans problème les proxies, load balancers, et pare-feux qui pourraient bloquer les connexions WebSocket. L'authentification se fait via les headers HTTP classiques (cookies, tokens).

3. Reconnexion native : Le navigateur gère automatiquement la reconnexion SSE en cas de perte de connexion, avec un mécanisme de reprise basé sur un \`Last-Event-ID\`, ce qui garantit qu'aucune notification n'est perdue.

4. Quand utiliser WebSockets : Les WebSockets sont justifiés lorsque la communication bidirectionnelle en temps réel est nécessaire (chat, jeux, collaboration en temps réel). Pour des notifications simples, c'est une complexité superflue.`,
    options: [
      { letter: 'a', text: `Les WebSockets (Socket.io) sont la seule solution viable. Ils offrent une communication bidirectionnelle en temps réel avec la plus faible latence possible. SSE est une technologie obsolète et limitée. Le polling est toujours un anti-pattern et ne devrait jamais être utilisé.`, correct: false },
      { letter: 'b', text: `Le polling REST toutes les 5 secondes est la solution la plus simple et la plus fiable. Les WebSockets et SSE ajoutent une complexité inutile (gestion des connexions persistantes, reconnexion, load balancing). Pour un système de notifications non critique, un délai de 5 secondes est parfaitement acceptable.`, correct: false },
      { letter: 'c', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'd', text: `Pour ce cas d'usage spécifique (notifications serveur-vers-client), les Server-Sent Events (SSE) constituent le meilleur compromis. SSE utilise une simple connexion HTTP persistante unidirectionnelle (serveur vers client), ce qui suffit pour pousser des notifications. Il est plus simple à implémenter que les WebSockets, nativement supporté par les navigateurs, s'intègre naturellement avec l'infrastructure HTTP existante (proxies, load balancers, authentification), et gère automatiquement la reconnexion. Les WebSockets seraient une sur-ingénierie car la communication bidirectionnelle n'est pas nécessaire ici (le client n'a pas besoin d'envoyer des données en temps réel au serveur via ce canal).`, correct: true },
      { letter: 'e', text: `Il faut utiliser les trois technologies simultanément : WebSockets comme canal principal, SSE comme fallback, et polling comme dernier recours. Cela garantit la compatibilité avec tous les navigateurs et tous les types de réseau.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 11,
    context: `En tant qu'ingénieur fullstack au MTNMA, vous travaillez sur une application de gestion des marchés publics. L'application utilise Spring Boot (Java) pour le backend, Angular pour le frontend, et PostgreSQL comme base de données. Une fonctionnalité critique permet aux fournisseurs de soumettre leurs offres avant une date limite. Après la date limite, les offres doivent être "scellées" et rendues accessibles uniquement à la commission d'évaluation.

Le système actuel présente un bug critique : les requêtes de soumission qui arrivent dans les dernières secondes avant la date limite sont parfois acceptées après la date limite en raison d'un décalage entre l'horloge du serveur applicatif et celle du serveur de base de données. De plus, un développeur a constaté que la requête SQL suivante, exécutée dans un contrôleur Spring sans annotation transactionnelle, pose problème lors de la soumission :

\`\`\`java
@PostMapping("/offers")
public ResponseEntity<?> submitOffer(@RequestBody OfferDTO offer) {
    // Vérifier la date limite
    Tender tender = tenderRepo.findById(offer.getTenderId()).orElseThrow();
    if (LocalDateTime.now().isAfter(tender.getDeadline())) {
        return ResponseEntity.status(403).body("Deadline passed");
    }
    
    // Sauvegarder l'offre
    Offer saved = offerRepo.save(mapToEntity(offer));
    
    // Mettre à jour le compteur d'offres
    tender.setOfferCount(tender.getOfferCount() + 1);
    tenderRepo.save(tender);
    
    return ResponseEntity.status(201).body(saved);
}
\`\`\``,
    question: `Parmi les analyses suivantes, laquelle identifie avec le plus de précision et d'exhaustivité les problèmes architecturaux de ce code et propose les corrections les plus robustes ?`,
    analysis: `Cette question évalue la capacité du candidat à identifier des bugs de concurrence subtils dans du code backend transactionnel, un domaine critique pour les systèmes gouvernementaux où l'intégrité des données a des implications légales.

L'option C est la réponse correcte car elle identifie les trois problèmes distincts et propose des solutions appropriées pour chacun :

1. Vérification de la date limite dans la base de données : La comparaison \`LocalDateTime.now()\` utilise l'horloge du serveur applicatif, qui peut être décalée par rapport à celle de la base de données. De plus, entre la vérification et l'insertion, du temps s'écoule (I/O, réseau). Déplacer la vérification dans la requête SQL (\`INSERT INTO offers (...) SELECT ... FROM tenders WHERE id = ? AND deadline > NOW()\`) utilise l'horloge unique de la base de données et rend l'opération atomique.

2. Absence de transaction : Sans \`@Transactional\`, chaque opération de base de données s'exécute dans sa propre transaction auto-commise. Si l'enregistrement de l'offre réussit mais que la mise à jour du compteur échoue (ex: exception réseau), les données seront incohérentes.

3. Race condition sur le compteur : L'opération \`getOfferCount() + 1\` lit la valeur, l'incrémente en mémoire Java, puis l'écrit. Si deux requêtes concurrentes lisent la même valeur (ex: 5), les deux écriront 6, perdant une incrémentation. C'est un cas classique de "lost update".`,
    options: [
      { letter: 'a', text: `Le seul problème est le décalage d'horloge. Il faut synchroniser les serveurs via NTP (Network Time Protocol) et utiliser \`tender.getDeadline().isAfter(LocalDateTime.now())\` au lieu de la comparaison actuelle.`, correct: false },
      { letter: 'b', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'c', text: `Le code présente trois problèmes fondamentaux : (1) La vérification de la date limite côté applicatif est sujette à des race conditions et au décalage d'horloge ; la vérification doit être déplacée dans la base de données via une contrainte ou une clause WHERE dans la requête d'insertion. (2) L'absence de transaction (\`@Transactional\`) signifie que si l'UPDATE du compteur échoue, l'offre sera enregistrée mais le compteur sera incohérent. (3) L'incrémentation du compteur via \`getOfferCount() + 1\` est une race condition classique ; elle doit être remplacée par un UPDATE atomique (\`UPDATE tenders SET offer_count = offer_count + 1 WHERE id = ?\`) ou mieux, calculée dynamiquement via un COUNT sur la table des offres.`, correct: true },
      { letter: 'd', text: `Le problème est que Spring Boot n'est pas adapté pour les opérations temps-réel avec des contraintes de timing strict. Il faut migrer vers un framework réactif comme Spring WebFlux pour garantir un traitement non-bloquant des requêtes dans les dernières secondes.`, correct: false },
      { letter: 'e', text: `Il suffit d'ajouter l'annotation \`@Transactional\` sur la méthode et de synchroniser les horloges via NTP. La transaction garantira l'atomicité et la cohérence de toutes les opérations.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 12,
    context: `En tant qu'ingénieur en développement au MTNMA, vous êtes responsable de la conception de la base de données pour un système national d'identité numérique. Le système doit stocker les informations de ~4,5 millions de citoyens mauritaniens, supporter des recherches par nom (en arabe et en français), numéro d'identification national (NNI), date de naissance, et lieu de naissance. Les exigences de performance sont : temps de réponse < 500ms pour les recherches, disponibilité de 99,9%, et conformité aux réglementations sur la protection des données personnelles.

Un développeur junior propose le schéma suivant pour la table principale :

\`\`\`sql
CREATE TABLE citizens (
    id SERIAL PRIMARY KEY,
    full_data JSONB NOT NULL
);
\`\`\`

Il argumente que stocker toutes les données dans une colonne JSONB offre une flexibilité maximale car le schéma peut évoluer sans migration de base de données, et PostgreSQL indexe efficacement le JSONB.`,
    question: `Parmi les évaluations suivantes, laquelle représente l'analyse la plus rigoureuse de cette proposition et la recommandation architecturale la plus appropriée ?`,
    analysis: `Cette question évalue la capacité du candidat à concevoir un schéma de base de données adapté à un système critique de grande envergure, en équilibrant performance, intégrité des données et flexibilité. Un système d'identité nationale exige un niveau élevé d'intégrité des données que le "tout JSONB" ne peut pas garantir.

L'option D est la réponse correcte car elle propose une approche pragmatique et équilibrée :

1. Colonnes typées pour les données critiques : Le NNI, les noms, la date de naissance sont des données structurées et stables. Les stocker dans des colonnes typées permet :
   - Des contraintes d'intégrité (UNIQUE sur NNI pour éviter les doublons, NOT NULL pour les champs obligatoires).
   - Des types de données appropriés (DATE pour les dates, VARCHAR avec contraintes pour les noms).
   - Des index optimisés et spécialisés.

2. Index trigrammes (pg_trgm) : Essentiels pour la recherche par nom, en particulier pour des noms arabes qui peuvent être translittérés de différentes manières en français. L'extension pg_trgm de PostgreSQL permet des recherches floues performantes avec les opérateurs \`%\` et \`similarity()\`.

3. JSONB pour les métadonnées extensibles : Conserver une colonne JSONB pour des données dont la structure peut évoluer (ex: informations complémentaires, métadonnées de biométrie) est un bon compromis qui évite des migrations fréquentes pour des champs non critiques.

4. Pourquoi pas "tout JSONB" : Le stockage de données critiques en JSONB empêche l'application de contraintes d'intégrité au niveau de la base de données. Sans contrainte UNIQUE sur le NNI, rien n'empêche l'insertion de doublons. Sans contrainte NOT NULL, des citoyens peuvent être enregistrés sans nom. L'intégrité des données est reportée au niveau applicatif, ce qui est fragile.`,
    options: [
      { letter: 'a', text: `Le schéma JSONB est un bon choix pour la flexibilité. Il suffit d'ajouter des index GIN sur la colonne JSONB pour les champs les plus recherchés, et les performances seront satisfaisantes pour 4,5 millions d'enregistrements.`, correct: false },
      { letter: 'b', text: `Le JSONB est totalement inadapté. Il faut utiliser une base NoSQL comme MongoDB, spécialement conçue pour les documents JSON, qui offre de meilleures performances et une scalabilité horizontale native.`, correct: false },
      { letter: 'c', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'd', text: `Le schéma doit utiliser des colonnes typées explicites pour les données structurées et critiques (NNI, nom_arabe, nom_francais, date_naissance, lieu_naissance), avec des index B-tree sur les champs de recherche fréquents (NNI, nom), des index trigrammes (pg_trgm) pour la recherche floue par nom, et un index GiST ou fonctionnel pour les recherches par date. Le JSONB peut être conservé pour des métadonnées extensibles non critiques. Ce schéma hybride offre à la fois les contraintes d'intégrité nécessaires (NOT NULL, UNIQUE sur le NNI, contraintes CHECK sur les dates) et la flexibilité pour les champs évolutifs.`, correct: true },
      { letter: 'e', text: `Il faut normaliser complètement la base en 3NF avec des tables séparées pour chaque entité (citoyens, adresses, documents, etc.) et utiliser des vues matérialisées pour les requêtes complexes. La flexibilité du JSONB est un piège qui mènera à des données inconsistantes.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 13,
    context: `En tant qu'ingénieur en développement au MTNMA, vous encadrez une équipe de 4 développeurs juniors dans le cadre d'un projet Agile/Scrum. L'équipe développe une plateforme de dématérialisation des procédures administratives. Lors de la revue de sprint, le Product Owner exprime sa frustration : les fonctionnalités livrées ne correspondent pas à ses attentes, les bugs en production sont fréquents, et l'équipe semble constamment "à la traîne". Votre analyse révèle les problèmes suivants :

1. Les user stories sont vagues (ex: "En tant qu'utilisateur, je veux gérer mes documents") et n'ont pas de critères d'acceptation définis.
2. L'équipe ne fait pas de revue de code (code review). Le code est pushé directement sur la branche principale.
3. Il n'y a aucun test automatisé. Les tests sont effectués manuellement par le développeur qui a écrit le code.
4. Les estimations de sprint sont faites "au feeling" sans discussion technique.

Conformément à votre fiche de poste qui mentionne la "capacité à encadrer techniquement des développeurs de niveau inférieur" et l'"application des méthodologies TDD, BDD et Agile/Scrum", vous devez proposer des améliorations.`,
    question: `Parmi les plans d'amélioration suivants, lequel représente l'approche la plus complète et professionnelle pour résoudre ces problèmes ?`,
    analysis: `Cette question évalue la capacité de leadership technique et de mentorat du candidat, ainsi que sa compréhension pragmatique des méthodologies Agile. Un expert doit savoir que l'amélioration des processus est un effort continu et progressif, et non un changement radical imposé du jour au lendemain.

L'option C est la réponse correcte car elle démontre une approche de leadership technique mature et pragmatique :

1. Progressivité : L'introduction des changements est échelonnée sur plusieurs sprints, permettant à l'équipe d'absorber chaque nouvelle pratique avant d'en ajouter une autre. C'est conforme au principe d'amélioration continue (Kaizen) de l'agilité.

2. Prioritisation correcte : Les problèmes sont abordés dans l'ordre d'impact :
   - Les critères d'acceptation clairs résolvent le problème de "fonctionnalités ne correspondant pas aux attentes" immédiatement.
   - Le flux Git structuré empêche les pushes directs et réduit les régressions.
   - La revue de code améliore la qualité et constitue un outil de formation pour les juniors.
   - Les tests sont introduits graduellement, en commençant par le plus accessible.

3. Pas de rattrapage sur le code existant : Exiger de tester rétroactivement tout le code existant est un piège courant. La stratégie correcte est de tester le nouveau code et de tester le code existant uniquement quand il est modifié (stratégie "boy scout").

4. Estimations collaboratives : Les sessions de Planning Poker permettent de partager les connaissances techniques et d'obtenir des estimations plus réalistes que les estimations individuelles "au feeling".`,
    options: [
      { letter: 'a', text: `Imposer immédiatement le TDD (Test-Driven Development) strict à toute l'équipe. Refuser tout merge request qui n'a pas une couverture de code de 100%. C'est le moyen le plus rapide d'améliorer la qualité du code et de réduire les bugs.

Incorrect. Imposer le TDD strict et une couverture de 100% à une équipe junior qui n'a aucune expérience en tests automatisés est contre-productif. Cela ralentira considérablement l'équipe, créera de la frustration, et risque de produire des tests de faible qualité écrits uniquement pour satisfaire la métrique de couverture. L'adoption du TDD doit être progressive.`, correct: false },
      { letter: 'b', text: `Le problème est principalement organisationnel, pas technique. Il faut remplacer Scrum par Kanban pour éliminer la pression des sprints et permettre à l'équipe de livrer à son rythme. Les bugs seront naturellement moins fréquents quand l'équipe aura moins de pression.`, correct: false },
      { letter: 'c', text: `Mettre en place un plan d'amélioration progressif sur 3-4 sprints : (1) Sprint immédiat : Instaurer l'obligation de rédiger des critères d'acceptation clairs et testables pour chaque user story (format Given/When/Then) avant qu'elle ne soit acceptée dans le sprint. Mettre en place un flux Git structuré (Git Flow ou GitHub Flow) avec des branches de fonctionnalités et des merge requests obligatoires. (2) Sprint suivant : Introduire la revue de code obligatoire par au moins un pair avant tout merge. Commencer l'écriture de tests unitaires sur les nouvelles fonctionnalités uniquement (pas de rattrapage sur le code existant). (3) Sprints ultérieurs : Introduire progressivement les tests d'intégration, puis l'approche TDD pour les nouvelles fonctionnalités. Mettre en place des sessions de Planning Poker ou de Story Mapping pour les estimations collaboratives.`, correct: true },
      { letter: 'd', text: `Recruter un testeur QA dédié pour prendre en charge tous les tests. Cela libérera les développeurs pour se concentrer uniquement sur le code et augmentera la vélocité de l'équipe. Le testeur QA sera responsable de la qualité.`, correct: false },
      { letter: 'e', text: `Aucune de ces réponses.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 14,
    context: `En tant qu'ingénieur en développement au MTNMA, vous êtes responsable de la sécurité applicative d'un portail citoyen qui permet la soumission de demandes administratives avec téléversement de documents. Le portail est développé avec React (frontend) et Django REST Framework (backend). Lors d'un audit de sécurité interne, les vulnérabilités suivantes sont identifiées :

1. Le formulaire de connexion est vulnérable aux attaques par force brute (pas de limitation du nombre de tentatives).
2. Les réponses d'erreur de l'API révèlent des traces de pile (stack traces) détaillées en production.
3. Les fichiers téléversés ne sont pas validés côté serveur (seul le type MIME envoyé par le navigateur est vérifié).
4. Les tokens JWT sont stockés dans le \`localStorage\` côté client.
5. L'API ne valide pas l'origine des requêtes (absence de protection CSRF et CORS permissif avec \`Access-Control-Allow-Origin: *\`).`,
    question: `Parmi les plans de remédiation suivants, lequel identifie correctement les risques et propose les corrections les plus appropriées pour l'ensemble des vulnérabilités identifiées ?`,
    analysis: `Cette question évalue la capacité du candidat à effectuer une évaluation de sécurité complète et à proposer des remédiations appropriées pour chaque type de vulnérabilité. La sécurité applicative est une responsabilité fondamentale de tout ingénieur développeur, et un expert doit comprendre les différentes couches de protection nécessaires.

L'option C est la réponse correcte car elle traite exhaustivement chaque vulnérabilité avec la remédiation appropriée :

1. Rate limiting : Protège contre les attaques par force brute sans bloquer les utilisateurs légitimes (grâce au verrouillage progressif et au CAPTCHA).

2. Gestion des erreurs : Les stack traces en production sont un risque d'information disclosure. Elles révèlent la structure du code, les bibliothèques utilisées, et parfois des chemins de fichiers ou des informations sensibles.

3. Validation des fichiers par magic bytes : La vérification du type MIME envoyé par le navigateur est triviale à contourner (il suffit de modifier le header Content-Type). Les magic bytes sont les premiers octets d'un fichier qui identifient réellement son format (ex: les fichiers PDF commencent par \`%PDF\`, les JPEG par \`FF D8 FF\`). C'est la seule méthode fiable de validation côté serveur.

4. JWT dans cookies HttpOnly : Le localStorage est accessible par tout code JavaScript exécuté sur la page, y compris du code injecté via une faille XSS. Les cookies HttpOnly ne sont pas accessibles via JavaScript, éliminant ce vecteur d'attaque.

5. CORS strict et CSRF : \`Access-Control-Allow-Origin: *\` permet à n'importe quel site web de faire des requêtes à l'API, ouvrant la porte aux attaques CSRF et à l'exfiltration de données. Une whitelist stricte des origines et des tokens CSRF sont indispensables.`,
    options: [
      { letter: 'a', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'b', text: `Le problème le plus critique est le stockage des JWT dans localStorage, car il expose les tokens aux attaques XSS. Il faut migrer vers des cookies HttpOnly, Secure, SameSite=Strict. Les autres problèmes sont secondaires et peuvent être traités ultérieurement.`, correct: false },
      { letter: 'c', text: `Toutes les vulnérabilités sont critiques et doivent être traitées simultanément : (1) Implémenter un rate limiting (ex: django-ratelimit ou un rate limiter au niveau du reverse proxy) avec un verrouillage temporaire après N tentatives échouées et un CAPTCHA progressif. (2) Désactiver le mode DEBUG en production et configurer un gestionnaire d'erreurs personnalisé qui renvoie des messages génériques au client tout en loguant les détails côté serveur. (3) Valider les fichiers côté serveur en vérifiant les magic bytes (signature du fichier), en limitant la taille, en utilisant une whitelist de types autorisés, et en stockant les fichiers dans un répertoire hors du webroot avec des noms aléatoires. (4) Stocker les JWT dans des cookies HttpOnly, Secure, SameSite=Lax (ou Strict) pour les protéger des attaques XSS. (5) Configurer CORS avec une whitelist stricte des origines autorisées et implémenter une protection CSRF pour les cookies.`, correct: true },
      { letter: 'd', text: `La sécurité doit être gérée au niveau de l'infrastructure, pas de l'application. Il faut mettre en place un WAF (Web Application Firewall) devant le portail. Le WAF détectera et bloquera automatiquement les attaques par force brute, les injections, et les fichiers malveillants, sans nécessiter de modification du code applicatif.`, correct: false },
      { letter: 'e', text: `La solution est d'implémenter uniquement HTTPS et un certificat SSL valide. Le chiffrement du trafic protège contre toutes les attaques mentionnées car un attaquant ne peut pas intercepter les données en transit.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 15,
    context: `En tant qu'ingénieur en développement au MTNMA, vous êtes chargé de mettre en place une stratégie de tests pour une application critique de gestion budgétaire utilisée par le ministère des Finances. L'application est développée avec Angular (frontend) et Spring Boot (backend). Elle gère des calculs financiers complexes (ventilation budgétaire, engagements, mandatements) et des workflows d'approbation multi-niveaux.

L'équipe actuelle ne pratique aucun test automatisé. Un développeur senior propose de commencer par écrire des tests end-to-end (E2E) avec Selenium/Cypress pour tous les parcours utilisateurs critiques, en argumentant que cela couvre le maximum de code avec le minimum de tests.`,
    question: `Parmi les stratégies de test suivantes, laquelle représente l'approche la plus rigoureuse, efficace et maintenable pour ce type d'application ?`,
    analysis: `Cette question évalue la compréhension du candidat des stratégies de test logiciel et sa capacité à choisir l'approche la plus adaptée au contexte (application financière critique sans tests existants). Un expert doit connaître la pyramide de tests et savoir l'appliquer de manière pragmatique.

L'option C est la réponse correcte car elle applique la pyramide de tests de manière pragmatique et adaptée au contexte :

1. Pyramide de tests : La répartition correcte est ~70% tests unitaires, ~20% tests d'intégration, ~10% tests E2E. Cette répartition optimise le rapport coût/valeur : les tests unitaires sont rapides et précis, les tests d'intégration valident les interactions, et les E2E valident les parcours critiques.

2. TDD pour les calculs financiers : Les règles de calcul budgétaire sont parfaitement adaptées au TDD car elles ont des entrées/sorties clairement définies et des exigences réglementaires précises. Écrire le test d'abord garantit que le calcul est spécifié avant d'être implémenté, réduisant le risque d'erreur dans des opérations où une erreur de centimes peut avoir des conséquences légales.

3. Tests d'intégration ciblés : Pour une application avec un backend Spring Boot, les tests d'intégration (ex: \`@SpringBootTest\` avec une base H2 ou Testcontainers) valident que les endpoints API, les repositories, et la logique de service fonctionnent ensemble correctement.

4. E2E limités aux parcours critiques : Les workflows d'approbation multi-niveaux sont un exemple parfait de parcours à tester en E2E, car ils impliquent des interactions complexes entre plusieurs utilisateurs et composants.`,
    options: [
      { letter: 'a', text: `Les tests E2E sont effectivement la meilleure stratégie pour une application existante sans tests. Ils testent l'application "comme un utilisateur" et couvrent implicitement le frontend, le backend et la base de données en une seule suite de tests. C'est le meilleur retour sur investissement.

Incorrect. Les tests E2E sont les plus coûteux à écrire, les plus lents à exécuter, et les plus fragiles (changements d'UI, problèmes de timing, dépendances externes). Une stratégie basée uniquement sur les E2E est un anti-pattern connu sous le nom de "ice cream cone" (pyramide inversée). De plus, ils ne fournissent pas de feedback précis sur la localisation des bugs.`, correct: false },
      { letter: 'b', text: `Aucune de ces réponses.`, correct: false },
      { letter: 'c', text: `Adopter la pyramide de tests classique : une large base de tests unitaires rapides et isolés pour les règles métier (calculs financiers, validations), une couche intermédiaire de tests d'intégration pour les interactions entre composants (API endpoints avec base de données de test, services avec repositories), et une fine couche de tests E2E pour les parcours utilisateurs les plus critiques uniquement. Pour les calculs financiers, appliquer le TDD (Test-Driven Development) en écrivant d'abord les tests qui spécifient le comportement attendu du calcul, puis le code d'implémentation.`, correct: true },
      { letter: 'd', text: `Implémenter uniquement des tests unitaires avec une couverture de code de 90% minimum. Les tests unitaires sont rapides, fiables et précis. Combinés à une bonne couverture, ils garantissent que l'application fonctionne correctement à tous les niveaux.`, correct: false },
      { letter: 'e', text: `Externaliser les tests à une équipe QA dédiée qui effectuera des tests manuels exhaustifs à chaque release. Les développeurs doivent se concentrer sur l'écriture du code. La séparation des responsabilités entre développement et QA est une bonne pratique.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 16,
    context: `En tant qu'ingénieur en développement mobile au MTNMA, vous êtes chargé de développer une application mobile pour les agents administratifs en déplacement. L'application doit permettre :
1. La consultation hors-ligne de dossiers administratifs.
2. La prise de photos géolocalisées de documents.
3. La signature électronique de documents.
4. La synchronisation des données lorsque la connexion réseau est rétablie.

L'application doit fonctionner sur Android et iOS. L'équipe a des compétences en JavaScript/TypeScript et en Dart. Le délai est de 6 mois pour un MVP (Minimum Viable Product).

Un développeur propose React Native pour sa popularité et sa large communauté. Un autre propose Flutter pour ses performances. Un troisième suggère le développement natif (Kotlin/Swift) pour l'accès complet aux APIs système.`,
    question: `Parmi les analyses suivantes, laquelle évalue le plus correctement les options technologiques pour ce contexte spécifique ?`,
    analysis: `La bonne réponse est "Aucune des réponses proposées". Chaque option contient une analyse simplifiée qui ignore des compromis critiques pour ce contexte spécifique.

Option A (React Native) : Minimise les risques liés à la dépendance aux bibliothèques tierces pour des fonctionnalités critiques (signature électronique). Pour une application gouvernementale, dépendre d'une bibliothèque tierce non auditée pour la signature cryptographique est un risque de sécurité. De plus, la performance du bridge JavaScript peut poser problème pour le traitement d'images et la synchronisation de volumes de données.

Option B (Natif) : Exagère le besoin de natif. Les APIs de caméra et GPS sont bien supportées par Flutter et React Native. Le développement natif doublerait l'effort de développement (deux bases de code à maintenir), ce qui est incompatible avec le délai de 6 mois et la taille de l'équipe.

Option C (Flutter) : La plus proche d'une bonne réponse, mais présente comme un fait que "les performances sont proches du natif" sans nuancer. Plus important, elle minimise la complexité des platform channels pour la signature électronique, qui nécessitent une implémentation cryptographique spécifique à chaque plateforme (Keychain sur iOS, Keystore sur Android), un effort de développement et de test significatif.

Option E (PWA) : Les PWA ont des limitations critiques pour ce cas d'usage : accès limité au système de fichiers, pas de support natif de la signature cryptographique, fonctionnalités hors-ligne limitées comparées aux applications natives, et contrôle limité de la caméra sur iOS.

Une analyse experte reconnaîtrait que Flutter est probablement le meilleur compromis, MAIS elle devrait nuancer en identifiant les risques spécifiques (platform channels pour la signature, complexité de la synchronisation hors-ligne) et proposer un PoC (Proof of Concept) de 2-3 semaines pour valider la faisabilité des fonctionnalités critiques avant de s'engager définitivement.`,
    options: [
      { letter: 'a', text: `React Native est le meilleur choix car l'équipe a des compétences JavaScript/TypeScript. L'accès aux APIs natives (caméra, GPS, stockage) est garanti par les nombreuses bibliothèques communautaires disponibles. La performance sera suffisante pour cette application.`, correct: false },
      { letter: 'b', text: `Le développement natif (Kotlin/Swift) est la seule option viable. L'accès au système de fichiers sécurisé, à la caméra avec géolocalisation intégrée, et au module de signature cryptographique nécessite un accès direct aux APIs système sans couche d'abstraction.`, correct: false },
      { letter: 'c', text: `Flutter est le choix optimal. Il compile en code natif offrant des performances proches du natif, l'équipe a des compétences en Dart, et les plugins officiels couvrent la caméra, le GPS et le stockage local. Pour les fonctionnalités spécifiques (signature électronique), des platform channels peuvent être développés pour accéder aux APIs natives.`, correct: false },
      { letter: 'd', text: `Aucune des réponses proposées.`, correct: true },
      { letter: 'e', text: `Il faut développer une Progressive Web App (PWA) plutôt qu'une application native ou cross-platform. Les PWA fonctionnent hors-ligne grâce aux Service Workers, sont installables sur Android et iOS, et ne nécessitent pas de publication sur les stores d'applications.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 17,
    context: `En tant qu'ingénieur en développement au MTNMA, vous êtes chargé de concevoir et de déployer un pipeline CI/CD pour une application fullstack (Angular + Spring Boot + PostgreSQL). L'application est utilisée par 8 ministères et gère des données sensibles. L'équipe de 6 développeurs utilise Git et pousse actuellement du code directement sur la branche \`main\`. Les builds et les déploiements sont effectués manuellement par un développeur senior depuis sa machine locale.`,
    question: `Parmi les architectures de pipeline CI/CD suivantes, laquelle représente l'approche la plus complète, sécurisée et professionnelle pour ce contexte ?`,
    analysis: `Cette question évalue la capacité du candidat à concevoir un pipeline CI/CD complet et adapté au contexte d'une application gouvernementale critique, en intégrant les bonnes pratiques de DevOps, de sécurité et de collaboration.

L'option C est la réponse correcte car elle décrit un pipeline complet, progressif et sécurisé :

1. Feedback rapide : Le linting et les tests unitaires à chaque push permettent aux développeurs de détecter les erreurs immédiatement, sans attendre la fin d'une pipeline longue.

2. Quality gates multiples : Chaque étape du pipeline ajoute un niveau de validation. La fusion n'est possible que si toutes les validations automatiques ET humaines (revue de code) sont satisfaites.

3. Scans de sécurité automatisés : Pour une application gouvernementale traitant des données sensibles, l'analyse SAST et le scan de dépendances sont indispensables pour détecter les vulnérabilités avant le déploiement.

4. Déploiement progressif : La stratégie canary ou blue-green permet de déployer d'abord à un sous-ensemble d'utilisateurs et de rollback rapidement en cas de problème, minimisant l'impact d'un bug en production.

5. Gestion des secrets : Les clés de signature, identifiants de bases de données et autres secrets ne doivent jamais être exposés dans le code ou la configuration CI.`,
    options: [
      { letter: 'a', text: `Configurer un simple webhook Git qui déclenche un script shell sur le serveur de production à chaque push sur \`main\`. Le script effectue un \`git pull\`, reconstruit l'application et redémarre les services. C'est l'automatisation la plus simple et la plus directe.

Incorrect. Cette approche est dangereuse : elle déploie directement en production sans aucune validation, tests ou revue. Un push bugué sur \`main\` met immédiatement en panne 8 ministères. C'est l'antithèse d'un pipeline CI/CD professionnel.`, correct: false },
      { letter: 'b', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'c', text: `Mettre en place une pipeline multi-étapes déclenchée par événements Git : (1) À chaque push sur une branche de fonctionnalité : exécuter le linting, les tests unitaires, et l'analyse statique de sécurité (SAST) en parallèle pour un feedback rapide. (2) À la création d'une merge request : déclencher les tests d'intégration, la construction des artefacts (JAR, bundle Angular), et un scan de vulnérabilités des dépendances. La MR ne peut être fusionnée que si toutes les étapes passent ET qu'au moins un pair a approuvé la revue de code. (3) À la fusion dans \`develop\` : déployer automatiquement en environnement de staging. (4) À la création d'un tag de release : déployer en pré-production, exécuter les tests E2E automatisés, puis déployer en production avec une stratégie de déploiement progressif (canary ou blue-green). Les secrets (clés de signature, identifiants de BDD) sont gérés via un coffre-fort de secrets, jamais en clair dans le code ou la configuration CI.`, correct: true },
      { letter: 'd', text: `Configurer Jenkins avec deux étapes : (1) Build et tests unitaires à chaque push. (2) Déploiement manuel en production via un bouton "Deploy" dans Jenkins après validation par le chef de projet. Les tests d'intégration et E2E sont exécutés manuellement par l'équipe QA avant chaque release.`, correct: false },
      { letter: 'e', text: `Adopter le trunk-based development : tous les développeurs poussent directement sur \`main\` avec des feature flags pour les fonctionnalités en cours. La pipeline s'exécute à chaque push et déploie automatiquement en production si tous les tests passent. Cette approche élimine la complexité des branches et accélère les livraisons.`, correct: false }
    ]
  },
  {
    type: 'multiple',
    order: 18,
    context: `En tant qu'ingénieur en développement au MTNMA, vous êtes chargé d'optimiser les performances d'une API back-end Django qui sert un portail de services administratifs. Les utilisateurs signalent des temps de réponse de 5 à 10 secondes sur certaines pages. L'analyse avec Django Debug Toolbar révèle les problèmes suivants :

1. La page "Liste des demandes d'un citoyen" effectue 1 requête pour récupérer les demandes, puis 1 requête supplémentaire par demande pour récupérer le service associé, puis 1 autre par demande pour récupérer le statut actuel. Pour un citoyen avec 50 demandes, cela produit 101 requêtes SQL (problème N+1).
2. La page "Statistiques globales" recalcule des agrégations complexes (COUNT, SUM, AVG) sur des millions de lignes à chaque chargement.
3. L'API sérialise les objets en utilisant \`ModelSerializer\` de DRF avec tous les champs, y compris des relations imbriquées profondes qui ne sont pas nécessaires pour l'affichage de la liste.`,
    question: `Parmi les stratégies d'optimisation suivantes, lesquelles identifient correctement les problèmes et proposent les solutions les plus appropriées ?`,
    analysis: `Cette question évalue la capacité du candidat à diagnostiquer et résoudre des problèmes de performance courants dans une application Django/DRF, en utilisant les outils et techniques appropriés à chaque type de problème.

Les options B et C sont toutes deux correctes car elles adressent des problèmes distincts avec des solutions spécifiques et adaptées :

Option B : Le problème N+1 est l'un des anti-patterns de performance les plus courants dans les applications ORM. Django fournit des outils natifs (\`select_related\` et \`prefetch_related\`) pour résoudre ce problème de manière élégante. La réduction de 101 requêtes à 2-3 requêtes aura un impact immédiat et dramatique sur le temps de réponse. La création de serializers dédiés par vue est une bonne pratique DRF qui évite la sur-sérialisation (envoi de données inutiles).

Option C : Pour des agrégations coûteuses sur de grands volumes de données, le recalcul à chaque requête est prohibitif. Le caching et les vues matérialisées sont des solutions complémentaires :
- Redis offre un cache rapide en mémoire avec expiration automatique.
- Les vues matérialisées PostgreSQL pré-calculent et stockent les résultats des requêtes complexes, offrant des temps de lecture quasi-instantanés.
- Les index ciblés accélèrent les requêtes d'agrégation en permettant à PostgreSQL de trouver les données sans scanner toute la table.

Option D est incorrecte car "jeter du matériel sur le problème" sans corriger les causes profondes (N+1, absence de cache) est un gaspillage de ressources. Avec le problème N+1, doubler la RAM ne réduira pas le nombre de requêtes SQL.`,
    options: [
      { letter: 'a', text: `Migrer l'intégralité de l'API de Django vers FastAPI (Python) ou Express (Node.js), car Django est intrinsèquement lent et n'est pas adapté aux applications à fort trafic.

Incorrect. Django, correctement configuré, est parfaitement capable de gérer des milliers de requêtes par seconde. Les problèmes décrits sont des problèmes de code et de requêtes, pas de framework. Les mêmes anti-patterns (N+1, absence de cache) produiraient les mêmes problèmes dans n'importe quel framework.`, correct: false },
      { letter: 'b', text: `Résoudre le problème N+1 en utilisant \`select_related()\` (pour les relations ForeignKey/OneToOne) et \`prefetch_related()\` (pour les relations ManyToMany/reverse FK) dans les QuerySets Django, réduisant les 101 requêtes à 2-3 requêtes avec des JOINs. Créer des serializers dédiés à la vue liste avec uniquement les champs nécessaires (\`fields = ['id', 'title', 'status_label', 'service_name', 'created_at']\`) pour réduire la charge de sérialisation et la taille de la réponse JSON.`, correct: true },
      { letter: 'c', text: `Mettre en place un système de cache à plusieurs niveaux pour les statistiques : un cache applicatif (ex: Redis) pour stocker les résultats des agrégations avec un TTL (Time-To-Live) approprié (ex: 15 minutes pour des statistiques qui ne nécessitent pas d'être en temps réel), et/ou des vues matérialisées PostgreSQL (\`MATERIALIZED VIEW\`) rafraîchies périodiquement pour les calculs les plus lourds. Ajouter des index de base de données ciblés sur les colonnes utilisées dans les clauses WHERE et GROUP BY des requêtes d'agrégation.`, correct: true },
      { letter: 'd', text: `Ajouter simplement plus de RAM et de CPU au serveur. Les performances des applications web sont principalement limitées par les ressources matérielles, et augmenter la puissance du serveur résoudra les problèmes de temps de réponse.`, correct: false },
      { letter: 'e', text: `Aucune de ces réponses.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 19,
    context: `En tant qu'ingénieur fullstack au MTNMA, vous êtes chargé de concevoir un système de workflow pour la validation des demandes administratives. Le processus est le suivant : un citoyen soumet une demande → un agent vérifie la complétude → un chef de service valide → un directeur approuve → le document est émis. À chaque étape, le validateur peut approuver, rejeter, ou demander des compléments d'information. Le système doit maintenir un historique complet et auditable de chaque action.

Un développeur propose d'implémenter le workflow via une colonne \`status\` (VARCHAR) dans la table \`requests\` avec les valeurs : 'submitted', 'verified', 'validated', 'approved', 'issued', 'rejected', 'pending_info'. La logique de transition est codée dans des conditions \`if/else\` dans le contrôleur :

\`\`\`python
@api_view(['POST'])
def update_status(request, request_id):
    req = Request.objects.get(id=request_id)
    new_status = request.data['status']
    
    if req.status == 'submitted' and new_status == 'verified':
        req.status = new_status
    elif req.status == 'verified' and new_status == 'validated':
        req.status = new_status
    elif req.status == 'submitted' and new_status == 'rejected':
        req.status = new_status
    # ... 15 autres conditions elif ...
    else:
        return Response({'error': 'Transition invalide'}, status=400)
    
    req.save()
    return Response({'status': req.status})
\`\`\``,
    question: `Parmi les analyses suivantes, laquelle identifie le plus précisément les problèmes de cette implémentation et propose l'architecture la plus robuste ?`,
    analysis: `Cette question évalue la capacité du candidat à reconnaître un problème d'architecture logicielle classique (absence de machine à états) et à proposer une solution structurée qui couvre tous les aspects d'un système de workflow (transitions, permissions, auditabilité, intégrité).

L'option C est la réponse correcte car elle identifie de manière exhaustive les quatre problèmes majeurs de l'implémentation et propose des solutions appropriées :

1. Machine à états : Le pattern State Machine est la solution standard pour gérer des workflows avec des états et des transitions définis. Il formalise les transitions autorisées, les rend déclaratives plutôt qu'impératives, et facilite la visualisation et le test du workflow. \`django-fsm\` ajoute des décorateurs \`@transition\` qui définissent les transitions autorisées directement sur le modèle.

2. Audit trail : Pour un système administratif gouvernemental, chaque action doit être tracée pour des raisons de conformité, de transparence et de résolution de litiges. L'absence de table d'historique est une faille critique.

3. Contrôle d'accès : La séparation des permissions par rôle est fondamentale. Un agent ne doit pas pouvoir "approuver" une demande, et un directeur ne devrait pas avoir à "vérifier" la complétude.

4. Transaction : Sans décorateur \`@transaction.atomic\`, une exception entre la modification de l'objet et le \`save()\` pourrait laisser l'objet dans un état inconsistant en mémoire.

L'option E (moteur BPM externe) peut être valide pour des workflows très complexes, mais pour un workflow linéaire à 5-7 étapes, c'est une sur-ingénierie qui ajoute une dépendance lourde et complexe.`,
    options: [
      { letter: 'a', text: `Le code est fonctionnel mais manque de lisibilité. Il suffit de refactoriser les conditions \`if/else\` en un \`switch/case\` (ou \`match\` en Python 3.10+) pour améliorer la lisibilité. Le reste de l'architecture est correct.`, correct: false },
      { letter: 'b', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'c', text: `L'implémentation présente plusieurs problèmes architecturaux critiques : (1) L'absence du patron State Machine (machine à états) rend les transitions fragiles, non documentées et difficiles à maintenir. Il faut implémenter une machine à états formelle (ex: avec la bibliothèque \`django-fsm\` ou un moteur de workflow) qui définit explicitement les états, les transitions autorisées, les conditions de garde (permissions par rôle), et les actions associées à chaque transition. (2) L'absence d'historique des transitions : aucune trace de qui a effectué quelle action, quand, et pourquoi. Il faut une table d'audit dédiée (\`status_history\`) avec l'horodatage, l'utilisateur, l'ancien statut, le nouveau statut, et un commentaire optionnel. (3) L'absence de vérification des permissions : n'importe quel utilisateur authentifié peut effectuer n'importe quelle transition. Les transitions doivent être conditionnées par le rôle de l'utilisateur (seul un directeur peut "approuver"). (4) L'absence de transaction : si le save() échoue après avoir modifié le statut en mémoire, l'état peut être incohérent.`, correct: true },
      { letter: 'd', text: `Le problème principal est l'utilisation d'une colonne VARCHAR pour le statut. Il faut utiliser un type ENUM en base de données (ou un IntegerField avec choices dans Django) pour contraindre les valeurs possibles. Le reste de la logique est acceptable.`, correct: false },
      { letter: 'e', text: `Il faut remplacer toute cette logique par un moteur de workflow externe comme Camunda ou Activiti. Implémenter un moteur de workflow maison est toujours une erreur car ces outils gèrent nativement les états, transitions, permissions et l'audit.`, correct: false }
    ]
  },
  {
    type: 'single',
    order: 20,
    context: `En tant qu'ingénieur en développement au MTNMA, vous êtes chargé de concevoir l'architecture d'un système d'interopérabilité entre les administrations mauritaniennes. Le système doit permettre à différentes applications ministérielles (état civil, impôts, douanes, éducation) d'échanger des données de manière sécurisée et standardisée. Chaque ministère utilise des technologies hétérogènes (certains en Java, d'autres en PHP, d'autres en .NET) et des formats de données différents.

Les exigences sont :
1. Chaque ministère doit pouvoir exposer et consommer des données sans modifier ses systèmes internes.
2. Un citoyen ne doit fournir une information qu'une seule fois (principe "Dites-le nous une fois").
3. Les échanges doivent être tracés, sécurisés (chiffrement, authentification) et conformes à la réglementation.
4. Le système doit être résilient : la panne d'un ministère ne doit pas bloquer les autres.

Un développeur propose de créer des connexions point-à-point directes entre chaque paire de ministères via des APIs REST. Chaque ministère exposerait une API et consommerait celles des autres.`,
    question: `Parmi les analyses suivantes, laquelle évalue le plus correctement la proposition et recommande l'architecture la plus adaptée à ces exigences d'interopérabilité ?`,
    analysis: `Cette question évalue la compréhension du candidat des architectures d'intégration d'entreprise, un domaine fondamental pour la transformation numérique d'une administration. Un expert doit connaître les patterns d'intégration et savoir choisir l'architecture la plus adaptée au contexte.

L'option D est la réponse correcte car elle décrit une architecture d'intégration standard et éprouvée pour l'interopérabilité entre systèmes hétérogènes :

1. Pourquoi pas le point-à-point (option A) : Avec N ministères, les connexions point-à-point créent N×(N-1)/2 liens à gérer. Pour 10 ministères, cela fait 45 connexions bilatérales, chacune avec son propre format, son propre protocole d'authentification, et sa propre logique de transformation. C'est un cauchemar de maintenance connu sous le nom de "spaghetti integration".

2. Le hub centralisé résout ce problème : Chaque ministère ne gère qu'une seule connexion (avec le hub). Le nombre de connexions passe de N×(N-1)/2 à N. Le hub centralise toute la complexité de transformation, routage et sécurité.

3. Résilience via les files d'attente : L'exigence 4 (la panne d'un ministère ne bloque pas les autres) est satisfaite par les communications asynchrones via message broker. Si le système des impôts est en panne, une demande de vérification fiscale est mise en file d'attente et traitée automatiquement quand le système revient en ligne.

4. Pourquoi pas GraphQL Federation (option E) : Bien que techniquement élégante, cette approche suppose que tous les ministères peuvent exposer un sous-graphe GraphQL, ce qui nécessiterait des modifications significatives de leurs systèmes existants (violation de l'exigence 1). De plus, GraphQL Federation est principalement conçue pour l'interrogation synchrone de données et ne gère pas nativement les échanges asynchrones résilients.`,
    options: [
      { letter: 'a', text: `Les connexions point-à-point sont la solution la plus simple et la plus performante. Chaque ministère a un contrôle total sur ses APIs et peut évoluer indépendamment. Il suffit de définir un standard de documentation d'API (ex: OpenAPI/Swagger) commun.`, correct: false },
      { letter: 'b', text: `La bonne approche est de forcer tous les ministères à migrer vers une base de données centralisée unique. Cela élimine le besoin d'APIs et garantit la cohérence des données en temps réel entre tous les systèmes.

Incorrect. C'est un anti-pattern gravissime pour un système interministériel. Une base de données centralisée crée un couplage total, un point de défaillance unique, des conflits de gouvernance des données, et nécessiterait une refonte complète de tous les systèmes existants.`, correct: false },
      { letter: 'c', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'd', text: `Mettre en place un ESB (Enterprise Service Bus) ou une plateforme d'intégration (API Gateway + Message Broker) qui agit comme un hub central d'échange. Chaque ministère ne communique qu'avec le hub, pas directement avec les autres ministères. Le hub assure : (1) La médiation et la transformation des formats de données (XML, JSON, CSV) entre les systèmes hétérogènes. (2) L'orchestration des flux d'échange avec des patterns d'intégration (routage, enrichissement, agrégation). (3) La sécurité centralisée (authentification via OAuth/OIDC, chiffrement TLS, validation des données). (4) Le monitoring, le logging et la traçabilité de tous les échanges. (5) La résilience via des files d'attente de messages (ex: RabbitMQ, Kafka) pour les communications asynchrones : si un ministère est temporairement indisponible, les messages sont mis en file d'attente et délivrés ultérieurement.`, correct: true },
      { letter: 'e', text: `Adopter une architecture GraphQL Federation où chaque ministère expose un sous-graphe GraphQL et un gateway central fédère tous les sous-graphes en un schéma unifié. Les clients interrogent le gateway unique et peuvent récupérer des données de plusieurs ministères en une seule requête.`, correct: false }
    ]
  }
];
