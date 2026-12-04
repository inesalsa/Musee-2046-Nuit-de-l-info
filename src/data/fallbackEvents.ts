import type { MuseumEvent } from '../types/event';

export const FALLBACK_EVENTS: MuseumEvent[] = [
  {
    id: 'evt-2006-nuit',
    year: 2006,
    approximate_label: 'À l’aube du XXIe siècle',
    pillar: 'fac_resistance',
    is_fictional: false,
    is_resistance: true,
    title_full: "La Veillée des Bâtisseurs : l'éveil de l'intelligence collective",
    title_faded: 'Une nuit blanche étudiante fondatrice...',
    summary_full:
      "Des étudiants et enseignants-chercheurs instituent un défi nocturne où l'on bâtit, de la tombée du jour jusqu'à l'aube, des œuvres numériques utiles et ouvertes. Ce rituel devient le creuset d'une culture humaniste de l'entraide.",
    summary_faded:
      "Des jeunes esprits réunis jusqu'au matin pour inventer ensemble, posant les bases d'une fraternité numérique.",
    summary_fragment: '...des lampes allumées jusqu’à l’aube, des carnets et du code partagé...',
    global_takeaway:
      "L'intelligence collective et le partage désintéressé entre pairs sont les premiers remparts d'une civilisation libre.",
  },
  {
    id: 'evt-2015-paris',
    year: 2015,
    approximate_label: 'Milieu des années 2010',
    pillar: 'ecologie_lowtech',
    is_fictional: false,
    is_resistance: false,
    title_full: 'Pacte de Paris et renaissance des ateliers Low-Tech',
    title_faded: 'Un pacte climatique mondial et le retour du sobre...',
    summary_full:
      "Alors que 195 nations signent l'Accord de Paris, ingénieurs, artisans et citoyens documentent en accès libre des technologies simples, réparables et peu énergivores capables d'affronter la raréfaction des ressources.",
    summary_faded:
      "Les États s'engagent pour le climat tandis que des ateliers ouverts réhabilitent l'objet durable et réparable.",
    summary_fragment: '...un serment climatique et les plans d’un four solaire posés sur l’établi...',
    global_takeaway:
      "La sobriété choisie n'est pas un renoncement : c'est l'art d'allier ingéniosité technique et respect de la Terre.",
  },
  {
    id: 'evt-2024-ai-act',
    year: 2024,
    approximate_label: 'Milieu des années 2020',
    pillar: 'sciences_ia',
    is_fictional: false,
    is_resistance: false,
    title_full: "Les Premières Lois des Automates et l'essor des modèles ouverts",
    title_faded: "Premières règles sur l'IA et défense du savoir ouvert...",
    summary_full:
      "L'Union européenne adopte le premier cadre juridique mondial protégeant les droits fondamentaux face à l'intelligence artificielle, tandis que des communautés scientifiques publient des modèles transparents et vérifiables.",
    summary_faded:
      "L'Europe fixe des garde-fous éthiques à l'IA pendant que des chercheurs défendent des algorithmes ouverts.",
    summary_fragment: '...inscrire la dignité humaine au cœur même des lois de la machine...',
    global_takeaway:
      "La gouvernance démocratique et la transparence des algorithmes garantissent que la science reste servante de l'humain.",
  },
  {
    id: 'evt-2026-prompt',
    year: 2026,
    approximate_label: 'L’Hiver de la Brèche',
    pillar: 'fac_resistance',
    is_fictional: true,
    is_resistance: true,
    title_full: "L'Étincelle de 3h42 : la traversée involontaire vers 2046",
    title_faded: 'Une phrase improbable tapée dans un laboratoire endormi...',
    summary_full:
      "Au cœur d'une nuit d'hiver, un étudiant saisit une question poétique et absurde dans un prototype universitaire. Une faille lumineuse s'ouvre : il découvre vingt années d'épreuves surmontées et revient témoigner avant que tout ne s'efface.",
    summary_faded:
      'Dans le silence de la nuit, une curiosité imprudente ouvre un corridor doré de vingt ans vers le futur.',
    summary_fragment: '...3h42, un halo d’or sur le bureau, et soudain les colonnes de 2046...',
    global_takeaway:
      "L'émerveillement et la curiosité libre demeurent les plus puissants moteurs de l'espérance humaine.",
  },
  {
    id: 'evt-2029-krach',
    year: 2029,
    approximate_label: 'Fin des années 2020',
    pillar: 'politique_economie',
    is_fictional: true,
    is_resistance: false,
    title_full: "La Grande Secousse de l'automatisation : l'épreuve des années 2030",
    title_faded: 'Choc économique brutal et vertige social en Europe...',
    summary_full:
      "Le remplacement soudain d'emplois administratifs, financiers et juridiques par des agents autonomes déclenche une récession rappelant les années 1930, ravivant angoisses sociales et crispations identitaires à travers l'Europe.",
    summary_faded:
      "L'automatisation sans filet plonge les métropoles dans une crise de la demande et une vive tension civique.",
    summary_fragment: '...bureaux vidés, inquiétude dans les rues, mais déjà des voix qui appellent à reconstruire...',
    global_takeaway:
      "Toute mutation technique qui oublie la justice sociale vacille ; c'est la solidarité qui rend le progrès habitable.",
  },
  {
    id: 'evt-2030-voitures-autonomes',
    year: 2030,
    approximate_label: 'Tournant des années 2030',
    pillar: 'sciences_ia',
    is_fictional: true,
    is_resistance: false,
    title_full: 'Les Carrosses sans Cocher : la révolution des véhicules autonomes partagés',
    title_faded: 'Des voitures qui conduisent seules et des boulevards rendus aux arbres...',
    summary_full:
      "Des flottes publiques et coopératives de véhicules électriques qui se conduisent tout seuls remplacent les voitures individuelles immobilisées 95 % du temps. La mortalité routière s'effondre et un tiers de la voirie redevient jardins, marchés et promenades.",
    summary_faded:
      'Les navettes autonomes partagées divisent le trafic urbain et rendent la rue aux enfants, aux arbres et aux piétons.',
    summary_fragment: '...des silhouettes silencieuses sans volant glissant sous des allées de platanes...',
    global_takeaway:
      "La mobilité autonome tient sa promesse humaniste lorsqu'elle cesse d'isoler pour devenir un bien commun apaisé.",
  },
  {
    id: 'evt-2031-republique',
    year: 2031,
    approximate_label: 'Le Printemps de la République',
    pillar: 'politique_economie',
    is_fictional: true,
    is_resistance: true,
    title_full: 'La Révolution Populaire de la Place de la République',
    title_faded: 'Un grand sursaut civique et pacifique au pied de Marianne...',
    summary_full:
      "Au printemps 2031, face à la crise de l'automatisation, des centaines de milliers de citoyens — ouvriers, étudiants, artisans, soignants et chercheurs — convergent pacifiquement vers la Place de la République à Paris. Sous le regard de la statue de Marianne tenant son rameau d'olivier, ils refusent la résignation et font naître les États Généraux de la Dignité.",
    summary_faded:
      "Autour de la statue de la Place de la République, un vaste mouvement populaire pacifique réinvente le pacte démocratique.",
    summary_fragment: '...des milliers de lanternes autour de Marianne et un rameau d’olivier levé vers le ciel...',
    global_takeaway:
      "Lorsque les citoyens se rassemblent dans la dignité et la fraternité, l'Histoire retrouve la force de se réinventer sans haine.",
  },
  {
    id: 'evt-2031-assises',
    year: 2031,
    approximate_label: 'Automne du Nouveau Pacte',
    pillar: 'politique_economie',
    is_fictional: true,
    is_resistance: true,
    title_full: 'Les Conventions Citoyennes du Dividende Numérique',
    title_faded: 'Réinvention du contrat social et partage des gains des machines...',
    summary_full:
      "Dans le sillage du sursaut civique européen, des assemblées citoyennes tirées au sort instituent une contribution sur le calcul automatisé à grande échelle, finançant la formation tout au long de la vie, la culture et le temps libéré.",
    summary_faded:
      'Des assemblées tirées au sort imaginent une contribution sur le calcul automatisé pour sécuriser chaque destin.',
    summary_fragment: '...tables rondes, écoute patiente et partage juste de la richesse créée par les machines...',
    global_takeaway:
      "La démocratie délibérative transforme les secousses technologiques en un contrat social plus juste et plus lumineux.",
  },
  {
    id: 'evt-2032-metiers',
    year: 2032,
    approximate_label: 'Début des années 2030',
    pillar: 'politique_economie',
    is_fictional: true,
    is_resistance: false,
    title_full: 'La Métamorphose des Métiers : du geste répétitif à l’artisanat augmenté',
    title_faded: 'Le travail se tourne vers le soin, la création, la réparation et la médiation...',
    summary_full:
      "Tandis que les tâches mécaniques disparaissent, une floraison de métiers profondément humains émerge : artisans réparateurs, médiateurs du soin, chefs d'orchestre d'IA, jardiniers urbains et passeurs culturels. La semaine de quatre jours libère le temps de vivre et d'apprendre.",
    summary_faded:
      "Le travail retrouve son sens : moins de saisie répétitive, plus de mains attentives, de soin et d'invention.",
    summary_fragment: '...des ateliers baignés de soleil où la machine seconde la main sans jamais remplacer le cœur...',
    global_takeaway:
      "La valeur du travail humain ne réside pas dans la répétition, mais dans l'attention à autrui, le jugement et la beauté.",
  },
  {
    id: 'evt-2033-archivistes',
    year: 2033,
    approximate_label: 'Années 2030',
    pillar: 'fac_resistance',
    is_fictional: true,
    is_resistance: true,
    title_full: "L'Opération « Bibliothèque en Cave » des chercheurs universitaires",
    title_faded: 'Des professeurs passionnés sauvent la mémoire scientifique libre...',
    summary_full:
      "Face à la privatisation des archives et au brouillard de contenus synthétiques, un réseau international de professeurs, bibliothécaires et doctorants érige des sanctuaires numériques hors-ligne et maillés sous les universités publiques.",
    summary_faded:
      'Des universitaires facétieux répliquent des pétaoctets de savoir libre sur des serveurs autonomes en sous-sol.',
    summary_fragment: '...des travées lumineuses sous les amphithéâtres où veille la mémoire du monde...',
    global_takeaway:
      "Préserver des sources libres, vérifiées et partagées est le socle même de la liberté de penser.",
  },
  {
    id: 'evt-2035-conjonctures',
    year: 2035,
    approximate_label: 'Cœur des années 2030',
    pillar: 'politique_economie',
    is_fictional: true,
    is_resistance: false,
    title_full: 'Les Nouvelles Conjonctures : économie de la durée et bilan du vivant',
    title_faded: 'Une prospérité nouvelle fondée sur la durée, la réparation et les communs...',
    summary_full:
      "Après la volatilité des chaînes mondiales, les territoires adoptent une nouvelle conjoncture économique : comptabilité triple bilan (financier, humain, écologique), coopératives locales et économie de l'usage qui récompense ce qui dure plutôt que ce qui s'use.",
    summary_faded:
      "La richesse ne se mesure plus à l'accumulation rapide, mais à la solidité des liens, des biens et des écosystèmes.",
    summary_fragment: '...des balances d’or mesurant le soin, la durée et la vitalité des territoires...',
    global_takeaway:
      "Réinventer ce que nous comptons comme richesse permet de réconcilier économie, dignité et limites planétaires.",
  },
  {
    id: 'evt-2036-sobriete-calcul',
    year: 2036,
    approximate_label: 'Milieu des années 2030',
    pillar: 'ecologie_lowtech',
    is_fictional: true,
    is_resistance: false,
    title_full: "Le Tournant de l'Informatique Frugale et des Micro-Réseaux Solaires",
    title_faded: 'Fin des centres géants énergivores, essor des réseaux de quartier...',
    summary_full:
      "Sous la contrainte énergétique et hydrique, le numérique se décentralise avec élégance : puces modulaires réparables garanties quinze ans, calculs exécutés localement et chaleur fatale réutilisée pour chauffer logements et serres municipales.",
    summary_faded:
      'Des ordinateurs sobres, durables et locaux alimentent les quartiers et chauffent les serres en hiver.',
    summary_fragment: '...moins de watts, des circuits modulaires et la tiédeur des calculs qui fait pousser les agrumes...',
    global_takeaway:
      "Les contraintes physiques, loin de brider le génie humain, éveillent une élégance technique plus douce et plus pérenne.",
  },
  {
    id: 'evt-2038-sante-ouverte',
    year: 2038,
    approximate_label: 'Fin des années 2030',
    pillar: 'sciences_ia',
    is_fictional: true,
    is_resistance: true,
    title_full: 'Les Maisons de Santé Éclairées : diagnostics ouverts et médecine préventive',
    title_faded: 'Des modèles médicaux communs épaulent les soignants de proximité...',
    summary_full:
      "Des consortiums hospitaliers publics publient des outils de diagnostic en bien commun capables d'anticiper les maladies rares tout en redonnant aux médecins et infirmiers le temps précieux de l'écoute humaine.",
    summary_faded:
      "Une médecine assistée ouverte renforce la prévention et libère du temps d'attention auprès de chaque patient.",
    summary_fragment: '...des molécules dévoilées en commun et une main posée sur l’épaule sans hâte...',
    global_takeaway:
      "La plus haute vocation de la science est de soulager la souffrance en plaçant l'humain avant le monopole.",
  },
  {
    id: 'evt-2039-p-vs-np',
    year: 2039,
    approximate_label: 'À l’orée des années 2040',
    pillar: 'sciences_ia',
    is_fictional: true,
    is_resistance: false,
    title_full: 'Les Nouvelles Frontières de la Complexité et des Preuves Assistées',
    title_faded: 'Une percée historique en mathématiques grâce au dialogue humain-machine...',
    summary_full:
      "Une coopération mondiale entre mathématiciens et assistants de preuve formelle établit des bornes inédites autour de P vs NP, ouvrant une ère de cryptographie post-quantique sûre et d'optimisation énergétique frugale.",
    summary_faded:
      'Intuition humaine et rigueur formelle repoussent ensemble une frontière mythique des mathématiques.',
    summary_fragment: '...des géométries dorées tracées à quatre mains entre chercheurs et machines...',
    global_takeaway:
      "L'alliance de l'intuition poétique humaine et de la rigueur logique ouvre des horizons que nul n'aurait atteints seul.",
  },
  {
    id: 'evt-2042-communs-agricoles',
    year: 2042,
    approximate_label: 'Début des années 2040',
    pillar: 'ecologie_lowtech',
    is_fictional: true,
    is_resistance: false,
    title_full: 'Les Jardins Sentinelles : agro-écologie et capteurs solaires libres',
    title_faded: 'Des fermes nourricières mariant savoirs paysans et capteurs sobres...',
    summary_full:
      "Des coopératives rurales et périurbaines associent agroforesterie, semences vivantes et petits capteurs solaires open hardware : la consommation d'eau est divisée par trois tandis que les sols retrouvent fertilité et oiseaux.",
    summary_faded:
      "L'union de la sagesse paysanne et de capteurs sobres régénère les terres et sécurise les récoltes locales.",
    summary_fragment: '...des vergers en terrasses, des capteurs de bois et le retour des hirondelles...',
    global_takeaway:
      "Unir la mémoire longue de la terre à la finesse d'outils sobres fonde une abondance calme et durable.",
  },
  {
    id: 'evt-2044-labo-fou',
    year: 2044,
    approximate_label: 'Milieu des années 2040',
    pillar: 'fac_resistance',
    is_fictional: true,
    is_resistance: true,
    title_full: 'L’Académie des Savants « Joyeusement Irrévérencieux »',
    title_faded: "L'esprit critique consacré comme pilier démocratique indépendant...",
    summary_full:
      "Les universités publiques obtiennent une indépendance constitutionnelle pour auditer librement toute technologie déployée dans l'espace civique, cultivant le doute méthodique, la pédagogie et un humour salutaire.",
    summary_faded:
      'Des chercheurs indépendants deviennent les vigies bienveillantes et libres de la transparence publique.',
    summary_fragment: '...des amphithéâtres ouverts sur la rue où l’on débat, doute et rit en pleine lumière...',
    global_takeaway:
      "Une société confiante chérit l'esprit critique, la liberté académique et le rire qui empêche les dogmes de figer le monde.",
  },
  {
    id: 'evt-2046-synthese',
    year: 2046,
    approximate_label: 'Horizon 2046',
    pillar: 'ecologie_lowtech',
    is_fictional: true,
    is_resistance: false,
    title_full: "2046 : La Cité Solaire d'une Humanité Réconciliée",
    title_faded: 'Un monde imparfait mais lumineux, coopératif et vivant...',
    summary_full:
      "Vingt ans après 2026, le monde n'est pas devenu un paradis figé, mais l'humanité a choisi la lumière du savoir partagé, la sobriété heureuse, le soin mutuel et la fraternité démocratique pour traverser le siècle.",
    summary_faded:
      "L'humanité a surmonté ses vertiges en plaçant la dignité, les communs et l'espérance au centre de la cité.",
    summary_fragment: '...les dates se dissolvent dans la lumière d’or, mais la promesse humaine demeure...',
    global_takeaway:
      "L'avenir n'est jamais une fatalité : il appartient à celles et ceux qui osent croire en la capacité humaine de s'élever ensemble.",
  },
];
