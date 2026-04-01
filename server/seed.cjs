const db = require('./db.cjs');

console.log('⚡ Réinitialisation des données...');
db.exec(`
  DELETE FROM user_answers; DELETE FROM attempts; DELETE FROM options; DELETE FROM questions; DELETE FROM profiles; DELETE FROM users;
  DELETE FROM sqlite_sequence WHERE name IN ('profiles','questions','options','attempts','user_answers','users');
`);

const insertProfile = db.prepare('INSERT INTO profiles (title, subtitle, description, icon, duration_default, tags) VALUES (?, ?, ?, ?, ?, ?)');
const insertQuestion = db.prepare('INSERT INTO questions (profile_id, type, context, question, analysis, order_num) VALUES (?, ?, ?, ?, ?, ?)');
const insertOption = db.prepare('INSERT INTO options (question_id, letter, text, is_correct) VALUES (?, ?, ?, ?)');

// ═══════════════════════════════════════════════
// PROFIL 1 : Ingénieur Développement Systèmes Numériques (100 questions)
// ═══════════════════════════════════════════════
const q1_20 = require('./data/sdn-q1-20.cjs');
const q21_45 = require('./data/sdn-q21-45.cjs');
const q46_70 = require('./data/sdn-q46-70.cjs');
const q71_100 = require('./data/sdn-q71-100.cjs');
const q1Data = [...q1_20, ...q21_45, ...q46_70, ...q71_100];

const p1 = insertProfile.run(
  'Ingénieur en Développement des Systèmes Numériques',
  'Front-end / Back-end / Mobile / Fullstack',
  'Préparation au concours MTNMA — Génie logiciel, Architecture applicative, API REST, Microservices, CI/CD, Docker, TDD, Agile, Fullstack',
  '💻',
  120,
  JSON.stringify(['React', 'Node.js', 'Docker', 'CI/CD', 'Sécurité', 'API REST', 'SQL', 'Agile', 'Architecture', 'Mobile'])
);
const pid1 = p1.lastInsertRowid;

// ═══════════════════════════════════════════════
// PROFIL 2 : Développeur Mobile Expert (Police Nationale)
// ═══════════════════════════════════════════════
const q2Data = [
  {
    type: 'single', order: 1,
    context: `En tant que développeur mobile pour la police nationale, vous participez à la conception d'une fonctionnalité "Live Video Triage" : diffusion vidéo en direct depuis le téléphone d'un agent vers un centre de commandement. L'équipe backend propose d'envoyer chaque image JPEG via des requêtes POST distinctes à un endpoint REST.`,
    question: `Quelle est la démarche initiale la plus rigoureuse et responsable ?`,
    analysis: `Aucune option n'est complète. La démarche correcte : identifier les raisons d'échec de l'approche REST/JPEG, provoquer une discussion architecturale collaborative, proposer WebRTC (faible latence, gestion de jitter, correction perte de paquets). L'option B (exiger WebSockets) est sous-optimale et non collaborative.`,
    options: [
      { letter: 'a', text: `Aucune des réponses proposées.`, correct: true },
      { letter: 'b', text: `Rejeter REST et exiger l'utilisation de WebSockets pour un flux H.264.`, correct: false },
      { letter: 'c', text: `Organiser un refinement Agile pour décomposer la user story en tâches techniques.`, correct: false },
      { letter: 'd', text: `Proposer une subscription GraphQL pour une communication temps réel moderne.`, correct: false },
      { letter: 'e', text: `Accepter la proposition REST pour livrer rapidement un prototype, optimiser plus tard.`, correct: false },
    ]
  },
  {
    type: 'multiple', order: 2,
    context: `Application critique pour la police nationale. Exigences : performances extrêmes (cartes tactiques), intégration matérielle profonde (Secure Element/Keystore, API caméra avancées), sécurité maximale contre la rétro-ingénierie, et rapidité de développement pour un prototype. Compétences équipe : Kotlin, Swift, JavaScript.`,
    question: `Lesquelles représentent avec précision les compromis critiques et la recommandation architecturale la plus logique ?`,
    analysis: `Le natif (C) offre performances, sécurité et accès matériel inégalés pour une app tactique. Flutter (B) est envisageable pour le prototypage mais les platform channels pour l'intégration matérielle spécifique sont un défi en production. L'affirmation que Flutter et React Native partagent le même bridge JS (A) est fausse.`,
    options: [
      { letter: 'a', text: `Flutter et React Native partagent la même architecture basée sur un pont JavaScript.`, correct: false },
      { letter: 'b', text: `Flutter pour le prototypage rapide, mais défis en production pour l'intégration matérielle spécifique via platform channels.`, correct: true },
      { letter: 'c', text: `Le développement natif (Kotlin/Swift) est la recommandation la plus prudente pour les performances, l'accès matériel direct, et la sécurité.`, correct: true },
      { letter: 'd', text: `Aucune des réponses proposées.`, correct: false },
      { letter: 'e', text: `React Native est optimal grâce aux compétences JavaScript et aux bibliothèques tierces pour l'accès matériel.`, correct: false },
    ]
  },
  {
    type: 'single', order: 3,
    context: `Application React Native critique. L'écran d'historique des incidents se fige plusieurs secondes, uniquement sur les anciens terminaux Android. Le profiler React Native ne montre ni re-renders excessifs, ni blocage du thread JavaScript. L'API backend répond en < 200ms.`,
    question: `Quelle est la stratégie d'investigation la plus pertinente ?`,
    analysis: `Les causes communes (re-renders, JS thread) étant écartées, l'expert doit passer au profilage natif Android Studio (CPU Profiler, Memory Profiler) pour inspecter le thread UI natif, l'allocation mémoire, et les appels système. Aucune option ne propose cette démarche.`,
    options: [
      { letter: 'a', text: `Appliquer React.memo et useCallback à tous les composants de la liste.`, correct: false },
      { letter: 'b', text: `Réécrire l'écran en natif (Kotlin) via un module natif.`, correct: false },
      { letter: 'c', text: `Aucune des réponses proposées.`, correct: true },
      { letter: 'd', text: `Utiliser une bibliothèque de virtualisation plus performante et augmenter la mémoire dans AndroidManifest.xml.`, correct: false },
      { letter: 'e', text: `Demander au backend de paginer l'endpoint GraphQL.`, correct: false },
    ]
  },
  {
    type: 'single', order: 4,
    context: `Application Android native (Kotlin) critique. Sécurité : PIN 6 chiffres, SQLCipher AES-256, clé dans Android Keystore (accessible après déverrouillage). L'appareil est perdu en zone hors réseau. Le MDM ne peut pas le contacter pour l'effacement.`,
    question: `Quelle affirmation décrit le plus exactement la posture de sécurité réelle ?`,
    analysis: `La vulnérabilité fondamentale : chiffrement fort (AES-256) couplé à un secret faible (PIN 6 chiffres). Un attaquant avec accès physique contourne le PIN (force brute, chip-off), puis utilise Frida pour intercepter la clé quand le Keystore la fournit. La bonne architecture : passphrase complexe indépendante du lockscreen.`,
    options: [
      { letter: 'a', text: `Aucune de ces réponses.`, correct: true },
      { letter: 'b', text: `Les données sont raisonnablement sécurisées grâce à la combinaison PIN + Keystore.`, correct: false },
      { letter: 'c', text: `Le risque le plus critique est le root/jailbreak pour extraire la clé du Keystore.`, correct: false },
      { letter: 'd', text: `La vulnérabilité est la décompilation de l'APK révélant la logique de chiffrement et les endpoints API.`, correct: false },
      { letter: 'e', text: `La principale vulnérabilité est l'incapacité du MDM et le risque d'attaque Man-in-the-Middle.`, correct: false },
    ]
  },
  {
    type: 'single', order: 5,
    context: `Application React Native avec nouvelle exigence : diffusion vidéo en direct depuis la caméra vers le centre de commandement. Très faible latence, haute fiabilité, consommation batterie minimale. Compétences : React Native, Kotlin, Swift.`,
    question: `Quelle stratégie d'architecture est la plus rigoureuse pour cette exigence ?`,
    analysis: `Le module natif dédié utilise le code natif pour les opérations de bas niveau (capture/encodage vidéo hardware-accelerated) et réserve React Native pour l'UI. La solution pure JS risque la performance, la WebView est un anti-pattern pour le temps réel, la réécriture complète est disproportionnée.`,
    options: [
      { letter: 'a', text: `Réécrire complètement l'application en natif. React Native est incapable de garantir la performance requise.`, correct: false },
      { letter: 'b', text: `Créer un module natif dédié (Kotlin/Swift) pour la capture, l'encodage matériel et la diffusion, avec une interface simple (start/stop) exposée au JavaScript.`, correct: true },
      { letter: 'c', text: `Développer tout en JavaScript avec react-native-camera et react-native-webrtc.`, correct: false },
      { letter: 'd', text: `Intégrer via une WebView chargeant une app web WebRTC.`, correct: false },
      { letter: 'e', text: `Aucune des réponses proposées.`, correct: false },
    ]
  },
];

// ═══════════════════════════════════════════════
// INSERTION
// ═══════════════════════════════════════════════
const insertAll = db.transaction(() => {
  for (const q of q1Data) {
    const qResult = insertQuestion.run(pid1, q.type, q.context, q.question, q.analysis, q.order);
    for (const opt of q.options) {
      insertOption.run(qResult.lastInsertRowid, opt.letter, opt.text, opt.correct ? 1 : 0);
    }
  }

  const p2 = insertProfile.run(
    'Développeur Mobile Expert',
    'Android / iOS / React Native / Flutter',
    'Préparation au concours — Développement mobile natif et cross-platform, sécurité mobile, performance, CI/CD mobile',
    '📱',
    60,
    JSON.stringify(['Android', 'iOS', 'React Native', 'Flutter', 'Kotlin', 'Swift', 'Sécurité Mobile', 'CI/CD'])
  );
  const pid2 = p2.lastInsertRowid;

  for (const q of q2Data) {
    const qResult = insertQuestion.run(pid2, q.type, q.context, q.question, q.analysis, q.order);
    for (const opt of q.options) {
      insertOption.run(qResult.lastInsertRowid, opt.letter, opt.text, opt.correct ? 1 : 0);
    }
  }
});

insertAll();
console.log(`✅ Base de données peuplée :`);
console.log(`   - Profil 1 : "${q1Data.length} questions" (Systèmes Numériques)`);
console.log(`   - Profil 2 : "${q2Data.length} questions" (Développeur Mobile)`);
