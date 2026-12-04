import type { EventChronicle } from '../types/event';

export const EVENT_CHRONICLES: Record<string, EventChronicle> = {
  'evt-2006-nuit': {
    location: 'Campus universitaires de France',
    story:
      "Dans un amphithéâtre aux fenêtres embuées, un petit groupe d'étudiants partage une cafetière tiède et un tableau couvert de schémas. À 5 heures du matin, un inconnu d'une autre équipe vient les débloquer sur un bug critique : personne ne cherche à écraser l'autre, tous veulent voir l'œuvre naître avant le lever du jour.",
    historicalDetails:
      "Lancée à la fin des années 2000 dans les universités françaises, cette tradition nocturne a formé des générations d'ingénieurs et de designers à la coopération sous contrainte, à l'open source et à l'engagement citoyen par le numérique.",
    humanistThought:
      "« Ce que l'on partage ne se divise pas : la connaissance multipliée entre pairs éclaire toute une génération. »",
  },
  'evt-2015-paris': {
    location: 'Le Bourget & ateliers citoyens européens',
    story:
      "Pendant que les diplomates applaudissent sous les verrières du Bourget, dans un petit atelier de Bretagne, deux ingénieures testent un déshydrateur solaire assemblé avec du bois de récupération et publient aussitôt leurs plans en licence libre.",
    historicalDetails:
      "Signé en décembre 2015 par 195 pays, l'Accord de Paris a coïncidé avec la structuration mondiale du mouvement Low-Tech : privilégier des objets utiles, durables, réparables par tous et documentés comme des communs.",
    humanistThought:
      "« La véritable grandeur technique n'est pas de dominer la nature, mais de composer avec elle avec mesure et grâce. »",
  },
  'evt-2024-ai-act': {
    location: 'Strasbourg & laboratoires ouverts',
    story:
      "Dans la grande bibliothèque d'une faculté de droit, juristes et informaticiens relisent côte à côte les premiers articles du règlement européen : pour la première fois, on inscrit dans le marbre qu'un algorithme ne doit jamais priver un citoyen d'explication ni de recours.",
    historicalDetails:
      "Adopté en 2024, l'AI Act classe les systèmes selon leur risque pour les droits fondamentaux, bannissant la notation sociale et encourageant en parallèle l'essor d'écosystèmes scientifiques auditables et ouverts.",
    humanistThought:
      "« Science sans conscience n'est que ruine de l'âme » — Rabelais, relu à l'âge des algorithmes.",
  },
  'evt-2026-prompt': {
    location: 'Laboratoire d’informatique, 3h42',
    story:
      "Fatigué mais curieux, un étudiant saisit une phrase presque enfantine dans un terminal oublié : « Montre-moi ce que nous aurons réussi de plus beau dans vingt ans. » La pièce s'emplit d'une lumière chaude de fin d'après-midi, et devant lui s'ouvrent les colonnades de 2046.",
    historicalDetails:
      "Point de bascule narratif de ce musée imaginaire : le voyageur rapporte de 2046 non pas des prédictions figées, mais la preuve sensible que les crises des années 2020–2030 ont débouché sur un sursaut humaniste.",
    humanistThought:
      "« Imaginer un avenir désirable est déjà le premier acte concret pour le faire advenir. »",
  },
  'evt-2029-krach': {
    location: 'Quartiers d’affaires d’Europe',
    story:
      "À l'automne 2029, Nadia, gestionnaire dans une mutuelle lyonnaise, découvre que son service entier est remplacé en trois semaines par des agents logiciels. Autour d'un café associatif, ses collègues transforment pourtant leur stupeur en cahier de propositions citoyennes.",
    historicalDetails:
      "Entre 2028 et 2030, la vague d'automatisation du secteur tertiaire contracte brutalement la consommation et fragilise les finances publiques, rappelant les déséquilibres des années 1930 — mais déclenche aussi une prise de conscience historique.",
    humanistThought:
      "« Les nuits de l'Histoire ne sont pas des impasses : elles obligent les peuples à réinventer leur solidarité. »",
  },
  'evt-2030-voitures-autonomes': {
    location: 'Grands boulevards & villes moyennes',
    story:
      "Un matin de mai 2030, Émile, 78 ans, commande d'un simple geste une petite navette électrique sans volant qui glisse silencieusement jusqu'à sa porte. En chemin, il sourit : l'ancien parking à quatre étages de sa rue est devenu un verger où jouent les enfants du quartier.",
    historicalDetails:
      "Dès 2030, l'adoption de flottes publiques et coopératives de véhicules autonomes partagés divise par quatre le parc automobile urbain, réduit drastiquement les accidents et libère jusqu'à 35 % d'espace public rendu aux arbres, aux vélos et aux places vivantes.",
    humanistThought:
      "« La machine qui libère l'espace et le temps accomplit sa promesse lorsqu'elle rend la cité aux rencontres humaines. »",
  },
  'evt-2031-republique': {
    location: 'Place de la République, Paris',
    story:
      "Le 14 mai 2031, la lumière du couchant embrase la statue de la Place de la République. Autour du piédestal où veillent la Liberté, l'Égalité et la Fraternité, des centaines de milliers de visages — blouses blanches, bleus de travail, étudiants, artistes — lèvent des lanternes dorées et débattent en cercles ouverts jusqu'à minuit. Aucune vitrine brisée, mais une détermination inébranlable : reprendre la main sur le destin commun.",
    historicalDetails:
      "Né en réponse à la Grande Secousse de 2029, le Printemps de la République fédère en quelques semaines les places de plus de 80 villes françaises autour de la grande statue parisienne de Marianne. Ce mouvement populaire pacifique impose la convocation des États Généraux de la Dignité, débouchant sur la charte des communs numériques, le droit à la reconversion rémunérée et le renouveau des assemblées citoyennes.",
    humanistThought:
      "« Un peuple debout dans la lumière et la fraternité prouve que la souveraineté populaire demeure la plus belle invention politique de l'humanité. »",
  },
  'evt-2031-assises': {
    location: 'Hémicycles citoyens d’Europe',
    story:
      "Cent cinquante citoyens tirés au sort — boulangère, lycéen, développeur, retraitée — travaillent six mois durant avec des économistes de tous bords. Le jour du vote final, leur proposition de Dividende Numérique recueille un applaudissement unanime et ému.",
    historicalDetails:
      "Inspirées par le sursaut populaire de 2031, plusieurs nations européennes instaurent une contribution progressive sur la puissance de calcul automatisée, finançant un socle universel de formation, les services publics et la réduction du temps de travail.",
    humanistThought:
      "« Confiance faite à la raison partagée : chaque citoyen, éclairé par le débat loyal, est capable de vouloir le bien commun. »",
  },
  'evt-2032-metiers': {
    location: 'Ateliers, hôpitaux & tiers-lieux',
    story:
      "Ancien analyste de dossiers standardisés, Karim est devenu médiateur de transition et luthier-réparateur d'instruments numériques. Il travaille quatre jours par semaine et consacre le vendredi à enseigner la réparation dans un lycée voisin.",
    historicalDetails:
      "Entre 2031 et 2034, l'emploi bascule massivement des tâches répétitives vers les métiers du lien, du soin, de la création artisanale, de la maintenance écologique et de la supervision critique des IA, soutenus par un droit universel à la bifurcation professionnelle.",
    humanistThought:
      "« Libérer l'humain de la tâche mécanique, c'est lui rendre le temps de devenir artisan de sa propre vie. »",
  },
  'evt-2033-archivistes': {
    location: 'Sous-sols universitaires & bibliothèques maillées',
    story:
      "Sous un amphithéâtre de Montpellier, une professeure d'informatique et trois doctorants baptisent affectueusement leur grappe de serveurs basse consommation « Hypatie ». Alimentée par des panneaux en toiture, elle conserve hors-ligne des millions d'articles scientifiques vérifiés.",
    historicalDetails:
      "En 2033, alors que le web commercial est saturé de textes générés sans source, le réseau universitaire « Bibliothèques en Cave » déploie plus de 400 nœuds autonomes reliés en pair-à-pair pour préserver les archives scientifiques, historiques et culturelles en accès libre.",
    humanistThought:
      "« Sauvegarder la mémoire vérifiée, c'est offrir aux générations futures une boussole contre l'oubli et l'illusion. »",
  },
  'evt-2035-conjonctures': {
    location: 'Coopératives & bassins économiques régionaux',
    story:
      "Dans une ancienne usine textile reconvertie en pôle d'économie circulaire, le rapport annuel affiche côte à côte trois colonnes : équilibre financier, bien-être des équipes et régénération de la rivière voisine. Les banques coopératives accordent leurs meilleurs taux aux entreprises qui réparent.",
    historicalDetails:
      "La réforme comptable européenne de 2035 généralise le triple bilan (financier, social, écologique), réorientant l'investissement vers la durée de vie des produits, l'économie de la fonctionnalité et la relocalisation résiliente.",
    humanistThought:
      "« L'économie n'est pas une fin en soi : elle est l'intendance fraternelle de la maison commune. »",
  },
  'evt-2036-sobriete-calcul': {
    location: 'Quartiers solaires & micro-réseaux',
    story:
      "En janvier 2036, la chaleur dégagée par le petit centre de calcul municipal d'un quartier de Nantes chauffe directement la serre communautaire voisine : les habitants y cueillent des herbes aromatiques tandis que les serveurs tournent à l'énergie solaire locale.",
    historicalDetails:
      "Face aux tensions électriques et hydriques, l'architecture informatique privilégie dès 2036 des processeurs modulaires réparables 15 ans, l'exécution de proximité et le couplage systématique avec les réseaux de chaleur urbains.",
    humanistThought:
      "« La plus haute sophistication technique ressemble souvent à la simplicité d'un écosystème où rien ne se perd. »",
  },
  'evt-2038-sante-ouverte': {
    location: 'Maisons de santé rurales & CHU publics',
    story:
      "Dans un village du Massif central, la docteure Lin consulte un assistant médical open source hébergé à l'hôpital régional pour repérer une pathologie rare en quelques secondes — puis ferme son écran pour écouter longuement son patient sans regarder sa montre.",
    historicalDetails:
      "En 2038, l'Alliance Hospitalière des Communs rend libres ses modèles de biologie structurale et de dépistage précoce, réduisant les déserts médicaux et accélérant la recherche sur les maladies négligées sans privatisation des données de santé.",
    humanistThought:
      "« Guérir parfois, soulager souvent, écouter toujours : la technique éclaire le geste, l'humanité demeure le remède. »",
  },
  'evt-2039-p-vs-np': {
    location: 'Instituts de mathématiques & réseaux ouverts',
    story:
      "Un soir d'octobre 2039, trois mathématiciennes à Paris, Dakar et Kyoto célèbrent en visioconférence la validation formelle d'un lemme sur lequel elles travaillaient depuis sept ans avec un assistant de preuve libre. L'intuition venait d'un croquis griffonné dans un train.",
    historicalDetails:
      "Sans clore tous les mystères, les nouvelles barrières de complexité démontrées en 2039 renforcent durablement la sécurité cryptographique post-quantique et permettent d'optimiser la consommation énergétique des réseaux électriques mondiaux.",
    humanistThought:
      "« La beauté d'un théorème partagé appartient à l'humanité tout entière, comme la lumière du soleil. »",
  },
  'evt-2042-communs-agricoles': {
    location: 'Vallées nourricières & fermes-ateliers',
    story:
      "À l'aube, des capteurs solaires enchâssés dans de petits boîtiers de châtaignier mesurent l'humidité des racines entre les rangs de pommiers et de blés anciens. Le village partage l'eau avec justesse et le chant des oiseaux a envahi les haies replantées.",
    historicalDetails:
      "En 2042, plus de 12 000 fermes-ateliers européennes combinent agroforesterie, semences paysannes et capteurs open hardware peu coûteux, divisant par trois les prélèvements d'eau tout en restaurant la biodiversité des sols.",
    humanistThought:
      "« Cultiver la terre avec patience et science douce, c'est signer une promesse de vie avec ceux qui viendront après nous. »",
  },
  'evt-2044-labo-fou': {
    location: 'Amphithéâtres ouverts & places publiques',
    story:
      "Chaque premier samedi du mois, des chercheurs au sourire malicieux installent un banc d'essai au milieu du marché pour tester en direct, devant les passants, la robustesse et la loyauté des nouveaux objets connectés de la ville.",
    historicalDetails:
      "Consacrée en 2044, l'indépendance constitutionnelle des audits universitaires publics crée un quatrième contre-pouvoir scientifique : transparent, pédagogique, accessible aux citoyens et immunisé contre les pressions commerciales.",
    humanistThought:
      "« Ose savoir, ose douter, et n'oublie jamais de sourire en cherchant la vérité. »",
  },
  'evt-2046-synthese': {
    location: 'La Cité Solaire de 2046',
    story:
      "Avant de regagner 2026, le voyageur s'arrête sur une esplanade de pierre claire baignée de soleil. Les voitures silencieuses glissent sous les arbres, des enfants lisent sur les marches d'une bibliothèque ouverte, et chacun semble disposer de ce bien devenu le plus précieux : le temps d'être humain.",
    historicalDetails:
      "Horizon 2046 : un monde toujours traversé de débats et d'imperfections, mais qui a prouvé que la peur n'a jamais le dernier mot lorsque l'intelligence, la sobriété et la fraternité choisissent de marcher ensemble.",
    humanistThought:
      "« L'humanisme n'est pas un rêve naïf : c'est la confiance lucide en notre pouvoir collectif d'éclairer le monde. »",
  },
};
